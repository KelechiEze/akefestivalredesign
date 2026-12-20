/*
  A product's picture as a PNG, for emails (/api/shop/image/classic-tee?colour=White).
  The shop draws most products as SVG (product-art.tsx), which Gmail and
  Outlook won't show, so the drawing is rendered to a 480 × 480 PNG here.
  Products with a real photo, and Aké Review covers, use those images
  directly (see productImageUrl in src/lib/shop/product-image.ts).
  Only catalog products and their own colours are drawn; anything else is 404.
*/
import { createElement } from "react";
import { ImageResponse } from "next/og";
import { productById } from "@/lib/shop/catalog";
import { drawProduct } from "@/components/features/shop/product-art";
import { svgString } from "@/lib/shop/svg-string";

const SIZE = 480;

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = productById(id.replace(/\.png$/, ""));
  if (!p || p.kind === "review") return new Response("Not found", { status: 404 });
  const wanted = new URL(request.url).searchParams.get("colour");
  const colour = p.colours.find((c) => c.name === wanted) ?? p.colours[0];

  let svg = svgString(drawProduct({ p, colour, id: "e" }));
  svg = svg.replace("<svg ", `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" `);
  const src = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

  return new ImageResponse(
    createElement(
      "div",
      { style: { width: SIZE, height: SIZE, display: "flex", alignItems: "center", justifyContent: "center", background: "#f3f1ef" } },
      createElement("img", { src, width: SIZE, height: SIZE }),
    ),
    { width: SIZE, height: SIZE, headers: { "Cache-Control": "public, max-age=604800, s-maxage=2592000, immutable" } },
  );
}
