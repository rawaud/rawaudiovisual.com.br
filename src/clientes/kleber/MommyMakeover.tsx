import React from "react";
import {
  AbsoluteFill,
  Easing,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONTE_KLEBER, KLEBER } from "./config";
import transcricao from "../../../clientes/dr-kleber-kurimori/trabalho/mommy-makeover/transcricao.json";
// Centro horizontal do Dr. em cada palavra-chave (medido no vídeo por posicao_medico.py)
import posicoes from "../../../clientes/dr-kleber-kurimori/trabalho/mommy-makeover/posicoes.json";

// Mommy Makeover: o vídeo já vem editado (assinatura, logo CENSK, vinheta).
// Aqui só entram as palavras-chave (estilo A editorial), presas à fala:
// cada uma começa na palavra-âncora da transcrição.
// Render: --public-dir=clientes/dr-kleber-kurimori

export const FPS_MOMMY = 30000 / 1001; // mesmo fps do original (29,97)
export const DURACAO_MOMMY = 263.93; // s

type Chave = {
  ancora: string; // palavra da fala onde a chave entra
  aprox: number; // segundo aproximado (para escolher a ocorrência certa)
  apoio: string;
  chave: string;
};

const CHAVES: Chave[] = [
  { ancora: "35", aprox: 6, apoio: "perfil da paciente", chave: "35 A 45 ANOS" },
  { ancora: "ativa", aprox: 10, apoio: "uma mulher muito", chave: "ATIVA" },
  { ancora: "menopausa", aprox: 47.6, apoio: "inclusive", chave: "PÓS-MENOPAUSA" },
  { ancora: "makeover", aprox: 74, apoio: "a transformação do corpo da mãe", chave: "MOMMY MAKEOVER" },
  { ancora: "especificamente", aprox: 89.5, apoio: "mais especificamente", chave: "MAMA + ABDÔMEN + LIPO" },
  { ancora: "conservador", aprox: 107.8, apoio: "na indicação", chave: "CONSERVADOR" },
  { ancora: "8", aprox: 126.6, apoio: "em um tempo único", chave: "8 A 12 HORAS" },
  { ancora: "risco", aprox: 146.8, apoio: "pós-operatório mais arrastado", chave: "MAIOR RISCO" },
  { ancora: "específica", aprox: 165.3, apoio: "indicação para uma", chave: "PACIENTE ESPECÍFICA" },
  { ancora: "ideal", aprox: 184.6, apoio: "cirurgia tripla", chave: "PACIENTE IDEAL" },
  { ancora: "seis", aprox: 199.5, apoio: "tempo aceitável", chave: "~6 HORAS" },
  { ancora: "recuperação", aprox: 210.5, apoio: "menos dor, mais mobilidade", chave: "RECUPERAÇÃO" },
  { ancora: "norte", aprox: 231.9, apoio: "evitar complicações", chave: "O NORTE PRINCIPAL" },
  { ancora: "saudável", aprox: 241.3, apoio: "paciente previamente", chave: "SAUDÁVEL" },
];

const DURACAO_CHAVE = 3; // s na tela (encurta se a próxima vier antes)
const VIDEO = staticFile("originais/mommy-makeover.mp4");
const { dourado, branco } = KLEBER.cores;

const limpar = (t: string) => t.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
const PALAVRAS: { inicio: number; texto: string }[] = [];
for (const s of transcricao as unknown as { words: [number, number, string][] }[]) {
  for (const [inicio, , texto] of s.words) PALAVRAS.push({ inicio, texto: limpar(texto) });
}

const INICIOS: number[] = CHAVES.map((c) => {
  const alvo = limpar(c.ancora);
  const achadas = PALAVRAS.filter((p) => p.texto === alvo);
  if (!achadas.length) throw new Error(`Âncora não encontrada na fala: ${c.ancora}`);
  return achadas.reduce((a, b) =>
    Math.abs(b.inicio - c.aprox) < Math.abs(a.inicio - c.aprox) ? b : a,
  ).inicio;
});

const suave = (frame: number, de: number, ate: number) =>
  interpolate(frame, [de, ate], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

// Ao lado do Dr., na altura do rosto, no lado com mais espaço.
// Quando ele está quase no centro, alterna os lados (a 1ª vai à direita,
// porque à esquerda está a assinatura com o nome).
const DISTANCIA_DO_CENTRO = 250; // px entre o centro dele e o texto (meia cabeça + folga)
type Lado = "esq" | "dir";
const LADOS: Lado[] = (posicoes as number[]).map((c, i) =>
  Math.abs(c - 960) < 120 ? (i % 2 === 0 ? "dir" : "esq") : c < 960 ? "dir" : "esq",
);

const PalavraChave: React.FC<{ c: Chave; lado: Lado; centro: number; dur: number }> = ({
  c,
  lado,
  centro,
  dur,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t1 = suave(frame, 0, 12);
  const t2 = suave(frame, 5, 19);
  const linha = suave(frame, 11, 29);
  const sai = interpolate(frame, [dur * fps - 8, dur * fps], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const borda = lado === "esq" ? centro - DISTANCIA_DO_CENTRO : centro + DISTANCIA_DO_CENTRO;
  const x0 = lado === "esq" ? KLEBER.margem : borda;
  const largura = Math.min(760, lado === "esq" ? borda - KLEBER.margem : KLEBER.largura - KLEBER.margem - borda);
  // palavra longa diminui para caber ao lado dele (Poppins 800 ≈ 0,72 em por letra)
  const maiorLinha = Math.max(...c.chave.split(" + ").map((l) => l.length));
  const tamanho = Math.min(96, Math.floor(largura / (maiorLinha * 0.72)));
  const alinhamento = lado === "esq" ? "right" : "left";
  return (
    <div
      style={{
        position: "absolute",
        top: 300,
        left: lado === "esq" ? x0 + Math.max(0, borda - KLEBER.margem - largura) : x0,
        width: largura,
        textAlign: alinhamento,
        opacity: sai,
      }}
    >
      <div
        style={{
          fontFamily: FONTE_KLEBER,
          fontWeight: 300,
          fontSize: Math.min(38, Math.floor(largura / (c.apoio.length * 0.52))),
          color: branco,
          whiteSpace: "nowrap",
          textShadow: "0 2px 10px rgba(0,0,0,0.45)",
          opacity: t1,
          transform: `translateY(${(1 - t1) * 18}px)`,
        }}
      >
        {c.apoio}
      </div>
      <div
        style={{
          fontFamily: FONTE_KLEBER,
          fontWeight: 800,
          fontSize: tamanho,
          lineHeight: 1.05,
          letterSpacing: -1,
          color: dourado,
          textShadow: "0 2px 14px rgba(0,0,0,0.35)",
          opacity: t2,
          transform: `translateY(${(1 - t2) * 22}px)`,
        }}
      >
        {c.chave.split(" + ").map((l, i, arr) => (
          <div key={i}>{i < arr.length - 1 ? `${l} +` : l}</div>
        ))}
      </div>
      <div
        style={{
          marginTop: 18,
          height: 4,
          width: 220 * linha,
          background: dourado,
          borderRadius: 2,
          marginLeft: lado === "esq" ? "auto" : 0,
        }}
      />
    </div>
  );
};

export const MommyMakeover: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <OffthreadVideo src={VIDEO} />
      {CHAVES.map((c, i) => {
        const inicio = INICIOS[i];
        const proxima = INICIOS[i + 1] ?? DURACAO_MOMMY;
        const dur = Math.min(DURACAO_CHAVE, proxima - inicio - 0.3);
        return (
          <Sequence
            key={i}
            from={Math.round(inicio * fps)}
            durationInFrames={Math.round(dur * fps)}
            layout="none"
          >
            <PalavraChave c={c} lado={LADOS[i]} centro={(posicoes as number[])[i]} dur={dur} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

export const MOMENTOS_CHAVES = INICIOS;
