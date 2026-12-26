import type { Metadata } from "next";
import ProductPage from "../_components/ProductPage";

export const metadata: Metadata = {
  title: "BOPP Tape Supplier in Mulund, Mumbai",
  description:
    'BOPP tape 2" & 3" width, 60-300 metres, 38-55 micron for carton sealing. Bulk supply from Mulund, Mumbai with delivery all over India. WhatsApp +91 77770 99930 for today\'s rate.',
  alternates: { canonical: "https://ddtec.in/bopp-tape" },
};

export default function Page() {
  return (
    <ProductPage
      data={{
        productId: "bopp-tape",
        heading: "BOPP Tape Supplier in Mulund, Mumbai",
        intro:
          "D D Tec supplies strong BOPP packing tape for carton sealing and dispatch packing, from Mulund, Mumbai with delivery all over India. Suitable for manufacturers, e-commerce sellers, warehouses and packers who need regular bulk supply at fair rates.",
        uses: [
          "Carton sealing for dispatch and courier packing",
          "E-commerce order packing",
          "Warehouse and godown packing",
          "Export and transport packing",
        ],
        faqs: [
          { q: "Which sizes are available?", a: 'BOPP tape is available in 2" and 3" width, 60-300 metres length and 38-55 micron thickness.' },
          { q: "What is the price?", a: "Rates change daily. Message us on WhatsApp with your size and quantity and we will share today's rate." },
          { q: "Do you deliver outside Mumbai?", a: "Yes, we are based in Mulund, Mumbai and deliver all over India." },
        ],
      }}
    />
  );
}
