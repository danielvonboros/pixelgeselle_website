import BackLinkBar from "../components/backLinkBar/BackLinkBar";
import ProductBand from "../components/productBand/ProductBand";
import Seo from "../components/seo/Seo";
import type { Trade } from "../content/trades/trade";
import Packages from "../sections/packages/Packages";
import ProductContact from "../sections/productDetail/ProductContact";
import ProductParts from "../sections/productDetail/ProductParts";

interface TradePageProps {
  trade: Trade;
}

// Branchenseite: dieselben Bausteine wie die Produkt-Detailseite, dazu die Preise der Startseite.
const TradePage = ({ trade }: TradePageProps) => {
  return (
    <>
      <Seo title={trade.documentTitle} />
      <BackLinkBar {...trade.backLink} />
      <ProductBand {...trade.hero} titleAs="h1" />
      <ProductParts parts={trade.needs} />
      <Packages />
      <ProductContact contact={trade.contact} />
    </>
  );
};

export default TradePage;
