export default function ProductHighlights() {
  const products = [
    { name: "Cool Sneakers", desc: "Trendy and comfy shoes", price: "$99" },
    { name: "Smart Watch", desc: "Stay connected on the go", price: "$199" },
    { name: "Wireless Earbuds", desc: "Crystal clear sound", price: "$49" },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-blue-100 to-pink-100">
      <h2 className="text-4xl font-bold text-center mb-12 text-purple-700">✨ Featured Products</h2>
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
        {products.map((p, idx) => (
          <div key={idx} className="bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transition transform duration-300">
            <h3 className="text-xl font-semibold text-pink-600">{p.name}</h3>
            <p className="text-gray-600">{p.desc}</p>
            <p className="mt-4 text-lg font-bold text-purple-700">{p.price}</p>
            <button className="mt-6 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-lg shadow hover:opacity-90">
              View Details
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
