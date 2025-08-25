"use client";
import { useState } from "react";
import useSWR from "swr";

export default function AddProductPage() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const { mutate } = useSWR("/api/products");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price, description}),
    });

    if (res.ok) {
      const newProduct = await res.json();
      mutate(); // refresh products list
      setName("");
      setDescription("");
      setPrice("");
      alert("✅ Product added!");
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white dark:bg-gray-900 shadow-lg rounded-2xl border border-gray-200 dark:border-gray-700">
      <h2 className="text-3xl font-extrabold mb-6 text-center bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
        Add Product
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 border rounded-lg text-black bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-pink-500"
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-3 border rounded-lg text-black bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-pink-500"
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full p-3 border rounded-lg text-black bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-pink-500"
          required
        />
        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold hover:from-pink-600 hover:to-purple-700 transition duration-300"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}



