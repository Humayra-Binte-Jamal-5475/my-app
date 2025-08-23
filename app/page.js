export default function Home() {
  return (
    <div>
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 bg-gray-900 text-white">
        <h1 className="text-2xl font-bold">MyShop</h1>
        <div className="space-x-6">
          <a href="/" className="hover:text-gray-300">Home</a>
          <a href="/products" className="hover:text-gray-300">Products</a>
          <a href="/login" className="hover:text-gray-300">Login</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20 text-center">
        <h2 className="text-4xl font-bold mb-4">Welcome to MyShop</h2>
        <p className="text-lg mb-6">Your one-stop store for all the best tech products.</p>
        <a
          href="/products"
          className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow hover:bg-gray-100"
        >
          Shop Now
        </a>
      </section>

      {/* Product Highlights */}
      <section className="py-16 px-6 text-center">
        <h3 className="text-3xl font-bold mb-10">Why Shop With Us?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="p-6 border rounded-lg shadow hover:shadow-lg">
            <h4 className="text-xl font-semibold mb-2">Quality Products</h4>
            <p>We handpick only the best and most reliable tech for you.</p>
          </div>
          <div className="p-6 border rounded-lg shadow hover:shadow-lg">
            <h4 className="text-xl font-semibold mb-2">Affordable Prices</h4>
            <p>Get the latest gadgets at prices that won’t break your wallet.</p>
          </div>
          <div className="p-6 border rounded-lg shadow hover:shadow-lg">
            <h4 className="text-xl font-semibold mb-2">Fast Shipping</h4>
            <p>We deliver your products quickly, right to your doorstep.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-6 text-center">
        <p>&copy; {new Date().getFullYear()} MyShop. All rights reserved.</p>
      </footer>
    </div>
  );
}
