import { NextResponse } from "next/server";
import { getProducts, addProduct } from "../../../lib/db";

export async function GET() {
  return NextResponse.json(getProducts());
}

export async function POST(req) {
  const body = await req.json();
  const newProduct = addProduct(body);
  return NextResponse.json(newProduct, { status: 201 });
}
