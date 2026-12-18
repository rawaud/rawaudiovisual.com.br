import { loadFont } from "@remotion/google-fonts/Poppins";

// Dr. Kleber Kurimori / CENSK: YouTube horizontal.
// Fonte provisória: Poppins (parecida com a Mont). Trocar pela Mont quando os arquivos chegarem.
export const { fontFamily: FONTE_KLEBER } = loadFont("normal", {
  weights: ["300", "400", "600", "700", "800"],
  subsets: ["latin", "latin-ext"],
});

export const KLEBER = {
  largura: 1920,
  altura: 1080,
  fps: 30,
  cores: {
    marinho: "#072052",
    profundo: "#020D21",
    dourado: "#D9AE7C",
    branco: "#FFFFFF",
  },
  // Área segura do YouTube
  margem: 96,
  base: 140,
} as const;
