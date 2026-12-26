import { Font } from "@react-pdf/renderer";

export function registerFonts(base = "") {
  Font.register({
    family: "Roboto",
    fonts: [
      { src: `${base}/fonts/Roboto/Roboto-Regular.ttf` },
      { src: `${base}/fonts/Roboto/Roboto-Bold.ttf`, fontWeight: "bold" },
      { src: `${base}/fonts/Roboto/Roboto-Italic.ttf`, fontStyle: "italic" },
    ],
  });

  Font.register({
    family: "Inter",
    fonts: [
      { src: `${base}/fonts/Inter/Inter-Regular.ttf` },
      { src: `${base}/fonts/Inter/Inter-Bold.ttf`, fontWeight: "bold" },
      { src: `${base}/fonts/Inter/Inter-Italic.ttf`, fontStyle: "italic" },
    ],
  });

  Font.register({
    family: "PT Serif",
    fonts: [
      { src: `${base}/fonts/PT_Serif/PT_Serif-Regular.ttf` },
      { src: `${base}/fonts/PT_Serif/PT_Serif-Bold.ttf`, fontWeight: "bold" },
      {
        src: `${base}/fonts/PT_Serif/PT_Serif-Italic.ttf`,
        fontStyle: "italic",
      },
    ],
  });

  Font.register({
    family: "Arimo",
    fonts: [
      { src: `${base}/fonts/Arimo/Arimo-Regular.ttf` },
      { src: `${base}/fonts/Arimo/Arimo-Bold.ttf`, fontWeight: "bold" },
      { src: `${base}/fonts/Arimo/Arimo-Italic.ttf`, fontStyle: "italic" },
    ],
  });
}
