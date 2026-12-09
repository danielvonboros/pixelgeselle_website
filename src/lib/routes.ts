import { findLegalPage, legalPages, type LegalPage } from "../content/legal";
import type { ProductDetail } from "../content/products/productDetail";
import { findProductDetail, productDetails } from "../content/products/productDetails";
import { productsPage } from "../content/products";
import type { Trade } from "../content/trades/trade";
import { findTrade, trades } from "../content/trades/tradeList";

export const NOT_FOUND_PATH = "/404";

export type ResolvedPage =
  | { kind: "home" }
  | { kind: "products" }
  | { kind: "product"; product: ProductDetail }
  | { kind: "trade"; trade: Trade }
  | { kind: "legal"; page: LegalPage }
  | { kind: "notFound" };

const homePaths = ["", "/index.html"];

export const resolvePage = (path: string): ResolvedPage => {
  const normalized = path.replace(/\/$/, "");
  if (homePaths.includes(normalized)) return { kind: "home" };
  if (normalized === productsPage.path) return { kind: "products" };
  const product = findProductDetail(normalized);
  if (product) return { kind: "product", product };
  const trade = findTrade(normalized);
  if (trade) return { kind: "trade", trade };
  const legalPage = findLegalPage(normalized);
  return legalPage ? { kind: "legal", page: legalPage } : { kind: "notFound" };
};

// Jede Seite, die der Build nach dist/ schreibt. Nur indexierbare Seiten kommen in die Sitemap.
export const routes = [
  { path: "/", indexable: true },
  { path: productsPage.path, indexable: true },
  ...productDetails.map((product) => ({ path: product.path, indexable: true })),
  ...trades.map((trade) => ({ path: trade.path, indexable: true })),
  ...legalPages.map((page) => ({ path: page.path, indexable: false })),
  { path: NOT_FOUND_PATH, indexable: false },
];
