let products = [
  { id: "1", name: "Laptop", description: "Fast and portable", price: 1200 },
  { id: "2", name: "Phone", description: "Latest smartphone", price: 800 },
  { id: "3", name: "Headphones", description: "Noise-cancelling", price: 250 },
];

export function getProducts() {
  return products;
}

export function addProduct(product) {
  const newProduct = { id: Date.now().toString(), ...product };
  products.push(newProduct);
  return newProduct;
}

