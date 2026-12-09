import createEmotionServer from "@emotion/server/create-instance";
import { renderToString } from "react-dom/server";
import Root from "./Root";
import { notFound } from "./content/notFound";
import { productsPage } from "./content/products";
import { resolvePage, type ResolvedPage } from "./lib/routes";
import { pageTitle, robots, seo, structuredData } from "./content/seo";
import { site } from "./content/site";
import { createEmotionCache } from "./theme/emotionCache";

// Einstieg für scripts/prerender.js beim Build, kommt nie in den Browser.

export { routes } from "./lib/routes";

export const siteUrl = site.url;

const escape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const documentTitle = (page: ResolvedPage) => {
  if (page.kind === "legal") return pageTitle(page.page.title);
  if (page.kind === "products") return pageTitle(productsPage.documentTitle);
  if (page.kind === "product") return pageTitle(page.product.documentTitle);
  if (page.kind === "trade") return pageTitle(page.trade.documentTitle);
  if (page.kind === "notFound") return pageTitle(notFound.documentTitle);
  return pageTitle();
};

const pathOf = (page: ResolvedPage) => {
  if (page.kind === "legal") return page.page.path;
  if (page.kind === "products") return productsPage.path;
  if (page.kind === "product") return page.product.path;
  if (page.kind === "trade") return page.trade.path;
  return "/";
};

const descriptionOf = (page: ResolvedPage) => {
  if (page.kind === "products") return productsPage.description;
  if (page.kind === "product") return page.product.description;
  if (page.kind === "trade") return page.trade.description;
  return undefined;
};

const headTags = (path: string) => {
  const page = resolvePage(path);
  const pagePath = pathOf(page);
  const url = `${site.url}${pagePath}`;
  const title = escape(documentTitle(page));
  const description = descriptionOf(page) ?? seo.description;
  const shareDescription = descriptionOf(page) ?? seo.shareDescription;

  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    // Die 404-Seite antwortet für jede unbekannte Adresse, deshalb nennt sie keine eigene kanonische URL.
    ...(page.kind === "notFound" ? [] : [`<link rel="canonical" href="${url}" />`]),
    `<meta name="robots" content="${robots(page.kind === "legal" || page.kind === "notFound")}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="de_DE" />`,
    `<meta property="og:site_name" content="${escape(site.name)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${escape(shareDescription)}" />`,
    `<meta property="og:image" content="${seo.image.url}" />`,
    `<meta property="og:image:width" content="${seo.image.width}" />`,
    `<meta property="og:image:height" content="${seo.image.height}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (page.kind === "home") {
    tags.push(`<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, "\\u003c")}</script>`);
  }
  return tags.join("\n    ");
};

export const render = (path: string) => {
  const cache = createEmotionCache();
  const { extractCriticalToChunks, constructStyleTagsFromChunks } = createEmotionServer(cache);
  const html = renderToString(<Root cache={cache} path={path} />);
  const styles = constructStyleTagsFromChunks(extractCriticalToChunks(html));

  return { html, head: `${headTags(path)}\n    ${styles}` };
};
