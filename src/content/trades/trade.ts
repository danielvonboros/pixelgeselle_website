import type { ProductBandContent, ProductDetail } from "../products/productDetail";

// Eine Branchenseite, z. B. "Website für Maler". Sie nutzt dieselben Bausteine wie die Produkt-Detailseiten.
export interface Trade {
  path: string;
  // Kurzer Name für Links im Footer.
  label: string;
  documentTitle: string;
  description: string;
  backLink: { href: string; label: string };
  hero: ProductBandContent;
  needs: ProductDetail["parts"];
  contact: ProductDetail["contact"];
}
