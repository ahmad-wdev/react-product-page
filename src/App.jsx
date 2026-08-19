import "./App.css";
import Header from "./components/Header.jsx";
import ProductImages from "./components/ProductImages.jsx";
import ProductInfo from "./components/ProductInfo.jsx";
import AddToCartButton from "./components/AddToCartButton.jsx";
import Footer from "./components/Footer.jsx";
function Home() {
  return (
    <>
      <Header />
      <ProductImages />
      <ProductInfo />
      <AddToCartButton />
      <Footer />
    </>
  );
}

export default Home;
