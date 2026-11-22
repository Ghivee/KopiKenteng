import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  const type = request.nextUrl.searchParams.get("type");

  try {
    switch (type) {
      case "products":
        const products = await prisma.product.findMany();
        return NextResponse.json(products);
      case "testimonials":
        const testimonials = await prisma.testimonial.findMany();
        return NextResponse.json(testimonials);
      case "promo":
        const promo = await prisma.promo.findFirst();
        return NextResponse.json(promo || { active: false, title: "", description: "", validUntil: null });
      default:
        return NextResponse.json(
          { error: "Invalid type parameter. Use: products, testimonials, or promo" },
          { status: 400 }
        );
    }
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

