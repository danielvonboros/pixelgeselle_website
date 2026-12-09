import { site } from "../content/site";

// Adressen der Demo-Seiten auf demos.pixelgesellen.de, genutzt von Hero, Preisen und Beispielen.
export const demoUrl = (slug: string) => `${site.demosUrl}/${slug}/`;
export const demoImage = (slug: string) => `${site.demosUrl}/catalog/${slug}.jpg`;
export const demoAddress = (slug: string) => `${site.demosUrl.replace(/^https?:\/\//, "")}/${slug}`;
