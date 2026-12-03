import type { StaticImageData } from "next/image";
import tamaluk from "./tamaluk.jpg";
import tamalukAr from "./tamaluk-ar.jpg";

// Screenshots per case-study slug. To add one: drop a 1440×900 JPG in this folder,
// import it here and add it under the project's slug. Projects without one use a drawn tile.
export const shots: Record<string, { src: StaticImageData; caption: string }[]> = {
  tamaluk: [
    { src: tamaluk, caption: "Homepage — English" },
    { src: tamalukAr, caption: "Homepage — Arabic (right-to-left)" },
  ],
};
