import Navbar from "../components/Navbar";
import ProductHighlights from "../components/ProductHighlights";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <section className="h-[70vh] flex flex-col justify-center items-center bg-gradient-to-r from-pink-200 to-blue-200 text-center">
        <h1 className="text-6xl font-bold text-purple-800 mb-4">Welcome to My Store</h1>
        <p className="text-xl text-gray-700 mb-6">Shop the best products with vibrant style.</p>
        <a href="/products" className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-6 py-3 rounded-lg shadow-lg hover:opacity-90">
          Explore Products
        </a>
      </section>
      <ProductHighlights />
      <Footer />
    </>
  );
}

