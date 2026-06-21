import { NextRequest, NextResponse } from "next/server";
import productsData from "@/data/products.json";
import testimonialsData from "@/data/testimonials.json";
import promoData from "@/data/promo.json";

export async function GET(request: NextRequest) {
  const type = request.nextUrl.searchParams.get("type");

  switch (type) {
    case "products":
      return NextResponse.json(productsData);
    case "testimonials":
      return NextResponse.json(testimonialsData);
    case "promo":
      return NextResponse.json(promoData);
    default:
      return NextResponse.json(
        { error: "Invalid type parameter. Use: products, testimonials, or promo" },
        { status: 400 }
      );
  }
}
