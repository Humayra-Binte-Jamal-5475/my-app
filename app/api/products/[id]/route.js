import { NextResponse } from "next/server";
import { getProducts } from "../../../../lib/db";

export async function GET(req, { params }) {
  const products = getProducts();
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(product);
}
