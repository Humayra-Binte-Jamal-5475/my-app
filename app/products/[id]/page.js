async function getProduct(id) {
  const res = await fetch(`http://localhost:3000/api/products/${id}`, {
    cache: "no-store", // always fetch fresh data
  });
  return res.json();
}

export default async function ProductDetails({ params }) {
  const product = await getProduct(params.id);

  if (product.error) {
    return <div className="p-6">Product not found.</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{product.name}</h1>
      <p className="text-gray-700">{product.description}</p>
      <p className="font-bold mt-2">${product.price}</p>
    </div>
  );
}
