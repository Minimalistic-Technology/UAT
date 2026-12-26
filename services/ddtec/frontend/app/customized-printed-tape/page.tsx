import type { Metadata } from "next";
import ProductPage from "../_components/ProductPage";

export const metadata: Metadata = {
  title: "Customized Printed BOPP Tape, MOQ Just 1 Box",
  description:
    'Customized printed BOPP tape with your logo, single, 2 or 3 colour printing. 2" = 72 pcs/box, 3" = 48 pcs/box, MOQ just 1 box. From Mulund, Mumbai, delivery all over India. WhatsApp +91 77770 99930.',
  alternates: { canonical: "https://ddtec.in/customized-printed-tape" },
};

export default function Page() {
  return (
    <ProductPage
      data={{
        productId: "customized-printed-tape",
        heading: "Customized Printed BOPP Tape - MOQ Just 1 Box",
        intro:
          "Put your brand name and logo on every carton you send. D D Tec makes customized printed BOPP tape with single, 2 or 3 colour printing, starting at a minimum order of just 1 box - ideal for D2C brands, e-commerce sellers and manufacturers who want branded packing without a big investment.",
        uses: [
          "Branded carton sealing for D2C and e-commerce orders",
          "Tamper-evident packing with your logo",
          "Manufacturer dispatch with brand identity",
          "Promotional and festive season packing",
        ],
        faqs: [
          { q: "What is the minimum order quantity?", a: 'MOQ is just 1 box. 2" tape = 72 pcs per box, 3" tape = 48 pcs per box.' },
          { q: "How many colours can be printed?", a: "Single, 2 or 3 colour printing is available. Roll length is 35-300 metres." },
          { q: "What is the lead time?", a: "Lead time is 1 week or more after design confirmation. Message us on WhatsApp with your logo to start." },
        ],
      }}
    />
  );
}
