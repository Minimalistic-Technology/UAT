import type { Metadata } from "next";
import ProductPage from "../_components/ProductPage";

export const metadata: Metadata = {
  title: "Stretch Film Supplier in Mulund, Mumbai",
  description:
    'Stretch film 4", 6", 8", 12" & 18" width, 23 & 52 micron, transparent and black for pallet wrapping. Bulk supply from Mulund, Mumbai with delivery all over India. WhatsApp +91 77770 99930.',
  alternates: { canonical: "https://ddtec.in/stretch-film" },
};

export default function Page() {
  return (
    <ProductPage
      data={{
        productId: "stretch-film",
        heading: "Stretch Film Supplier in Mulund, Mumbai",
        intro:
          "D D Tec supplies stretch film (wrapper film) for pallet wrapping and dispatch protection, from Mulund, Mumbai with delivery all over India. Used by furniture, door, aluminium profile, machinery and electronics businesses to keep goods safe and dust-free in transport.",
        uses: [
          "Pallet wrapping for warehouse and transport",
          "Furniture and door dispatch wrapping",
          "Machinery and equipment protection",
          "Carton bundling and load securing",
        ],
        faqs: [
          { q: "Which sizes are available?", a: 'Stretch film is available in 4", 6", 8", 12" and 18" width, in 23 and 52 micron, transparent and black.' },
          { q: "What is the price?", a: "Rates change daily. Message us on WhatsApp with your size and quantity and we will share today's rate." },
          { q: "Do you deliver outside Mumbai?", a: "Yes, we are based in Mulund, Mumbai and deliver all over India." },
        ],
      }}
    />
  );
}
