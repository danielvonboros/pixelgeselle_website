import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import SkipLink from "./components/skipLink/SkipLink";
import { resolvePage, type ResolvedPage } from "./lib/routes";
import Home from "./pages/Home";
import Legal from "./pages/Legal";
import NotFound from "./pages/NotFound";
import ProductDetailPage from "./pages/ProductDetailPage";
import Products from "./pages/Products";
import TradePage from "./pages/TradePage";

interface AppProps {
  path: string;
}

const renderPage = (page: ResolvedPage) => {
  if (page.kind === "home") return <Home />;
  if (page.kind === "products") return <Products />;
  if (page.kind === "product") return <ProductDetailPage product={page.product} />;
  if (page.kind === "trade") return <TradePage trade={page.trade} />;
  if (page.kind === "legal") return <Legal page={page.page} />;
  return <NotFound />;
};

function App({ path }: AppProps) {
  return (
    <>
      <SkipLink />
      <Header path={path} />
      <main id="main" tabIndex={-1}>{renderPage(resolvePage(path))}</main>
      <Footer />
    </>
  );
}

export default App;
