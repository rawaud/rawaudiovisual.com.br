import { Composition } from "remotion";
import { Reels } from "./Reels";
import { PreviaEstilo } from "./estilos/Previa";
import { DURACAO_REELS01, Reels01 } from "./reels01/Reels01";
import { PreviaPalavraChaveKleber } from "./clientes/kleber/PreviaPalavraChave";
import { KLEBER } from "./clientes/kleber/config";
import { DURACAO_MOMMY, FPS_MOMMY, MommyMakeover } from "./clientes/kleber/MommyMakeover";
import { ALTURA, FPS, LARGURA } from "./config";

export const RemotionRoot: React.FC = () => {
  return (
    <>
    {(["A", "B", "C"] as const).map((opcao) => (
      <Composition
        key={opcao}
        id={`Estilo${opcao}`}
        component={PreviaEstilo}
        defaultProps={{ opcao }}
        durationInFrames={FPS * 5}
        fps={FPS}
        width={LARGURA}
        height={ALTURA}
      />
    ))}
    {/* Estilo escolhido: gancho do B + legenda do A + palavra-chave do B */}
    <Composition
      id="EstiloEscolhido"
      component={PreviaEstilo}
      defaultProps={{ opcao: "A" as const, titulo: "B" as const, legenda: "A" as const, chave: "B" as const }}
      durationInFrames={FPS * 5}
      fps={FPS}
      width={LARGURA}
      height={ALTURA}
    />
    {/* Cliente Dr. Kleber Kurimori (YouTube 16:9) */}
    {(["A", "B", "C"] as const).map((opcao) => (
      <Composition
        key={`kleber${opcao}`}
        id={`KleberPalavraChave${opcao}`}
        component={PreviaPalavraChaveKleber}
        defaultProps={{ opcao }}
        durationInFrames={KLEBER.fps * 3}
        fps={KLEBER.fps}
        width={KLEBER.largura}
        height={KLEBER.altura}
      />
    ))}
    <Composition
      id="KleberMommyMakeover"
      component={MommyMakeover}
      durationInFrames={Math.round(DURACAO_MOMMY * FPS_MOMMY)}
      fps={FPS_MOMMY}
      width={KLEBER.largura}
      height={KLEBER.altura}
    />
    <Composition
      id="Reels01"
      component={Reels01}
      durationInFrames={Math.ceil(DURACAO_REELS01 * FPS)}
      fps={FPS}
      width={LARGURA}
      height={ALTURA}
    />
    <Composition
      id="Reels"
      component={Reels}
      durationInFrames={FPS * 5}
      fps={FPS}
      width={LARGURA}
      height={ALTURA}
    />
    </>
  );
};
