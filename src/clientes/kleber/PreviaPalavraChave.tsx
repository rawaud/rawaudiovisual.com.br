import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONTE_KLEBER, KLEBER } from "./config";

// Prévia de estilos de palavra-chave (sem vídeo do cliente ainda: fundo provisório).
export type OpcaoKleber = "A" | "B" | "C";

const { marinho, profundo, dourado, branco } = KLEBER.cores;
const APOIO = "toda cirurgia começa com";
const CHAVE = "PLANEJAMENTO";

const suave = (frame: number, de: number, ate: number) =>
  interpolate(frame, [de, ate], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

const Fundo: React.FC = () => (
  <AbsoluteFill
    style={{
      background: "linear-gradient(120deg, #e9ecef 0%, #d5dbe1 60%, #c3cad2 100%)",
    }}
  >
    {/* silhueta provisória do médico, um pouco à direita */}
    <div
      style={{
        position: "absolute",
        left: 1180,
        top: 250,
        width: 230,
        height: 280,
        borderRadius: "50%",
        background: "#5b6470",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 940,
        top: 520,
        width: 710,
        height: 700,
        borderRadius: "355px 355px 0 0",
        background: "#f4f6f8",
        boxShadow: "inset 0 0 0 6px #cfd5db",
      }}
    />
  </AbsoluteFill>
);

// A: editorial — apoio fino branco, palavra dourada grande, linha dourada
const OpcaoA: React.FC = () => {
  const frame = useCurrentFrame();
  const t1 = suave(frame, 0, 12);
  const t2 = suave(frame, 6, 20);
  const linha = suave(frame, 12, 30);
  return (
    <div style={{ position: "absolute", left: KLEBER.margem + 60, top: 400 }}>
      <div
        style={{
          fontFamily: FONTE_KLEBER,
          fontWeight: 300,
          fontSize: 46,
          color: marinho,
          opacity: t1,
          transform: `translateY(${(1 - t1) * 20}px)`,
        }}
      >
        {APOIO}
      </div>
      <div
        style={{
          fontFamily: FONTE_KLEBER,
          fontWeight: 800,
          fontSize: 104,
          lineHeight: 1.05,
          color: dourado,
          letterSpacing: -2,
          opacity: t2,
          transform: `translateY(${(1 - t2) * 24}px)`,
        }}
      >
        {CHAVE}
      </div>
      <div
        style={{
          marginTop: 22,
          height: 5,
          width: 260 * linha,
          background: dourado,
          borderRadius: 3,
        }}
      />
    </div>
  );
};

// B: tarja na parte de baixo (lower third) — azul-marinho com barra dourada
const OpcaoB: React.FC = () => {
  const frame = useCurrentFrame();
  const t = suave(frame, 0, 16);
  return (
    <div
      style={{
        position: "absolute",
        left: KLEBER.margem,
        bottom: KLEBER.base + 40,
        display: "flex",
        transform: `translateX(${(1 - t) * -60}px)`,
        opacity: t,
      }}
    >
      <div style={{ width: 12, background: dourado }} />
      <div
        style={{
          background: `${marinho}EE`,
          padding: "26px 44px 28px 36px",
        }}
      >
        <div
          style={{
            fontFamily: FONTE_KLEBER,
            fontWeight: 300,
            fontSize: 32,
            color: dourado,
          }}
        >
          {APOIO}
        </div>
        <div
          style={{
            fontFamily: FONTE_KLEBER,
            fontWeight: 800,
            fontSize: 78,
            lineHeight: 1.05,
            color: branco,
          }}
        >
          {CHAVE}
        </div>
      </div>
    </div>
  );
};

// C: painel lateral em degradê azul (como os cards do feed da CENSK)
const OpcaoC: React.FC = () => {
  const frame = useCurrentFrame();
  const painel = suave(frame, 0, 14);
  const t = suave(frame, 8, 22);
  return (
    <>
      <AbsoluteFill
        style={{
          background: `linear-gradient(90deg, ${profundo}F2 0%, ${marinho}D9 38%, ${marinho}00 58%)`,
          opacity: painel,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: KLEBER.margem + 60,
          top: 380,
          opacity: t,
          transform: `translateY(${(1 - t) * 24}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONTE_KLEBER,
            fontWeight: 400,
            fontSize: 44,
            color: branco,
          }}
        >
          {APOIO}
        </div>
        <div
          style={{
            fontFamily: FONTE_KLEBER,
            fontWeight: 800,
            fontSize: 104,
            lineHeight: 1.05,
            color: dourado,
            letterSpacing: -2,
          }}
        >
          {CHAVE}
        </div>
        <div style={{ marginTop: 22, height: 3, width: 200, background: branco, opacity: 0.6 }} />
      </div>
    </>
  );
};

export const PreviaPalavraChaveKleber: React.FC<{ opcao: OpcaoKleber }> = ({ opcao }) => {
  const { width } = useVideoConfig();
  return (
    <AbsoluteFill style={{ overflow: "hidden", width }}>
      <Fundo />
      {opcao === "A" ? <OpcaoA /> : opcao === "B" ? <OpcaoB /> : <OpcaoC />}
    </AbsoluteFill>
  );
};
