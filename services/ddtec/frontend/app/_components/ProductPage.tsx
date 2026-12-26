import Link from "next/link";
import { catalogueProducts, whatsappLink } from "./catalogueData";

export interface ProductPageData {
  productId: string;
  heading: string;
  intro: string;
  uses: string[];
  faqs: { q: string; a: string }[];
}

export default function ProductPage({ data }: { data: ProductPageData }) {
  const product = catalogueProducts.find((p) => p.id === data.productId)!;
  const others = catalogueProducts.filter((p) => p.id !== data.productId);
  return (
    <main className="bg-white dark:bg-slate-900">
      <section className="container mx-auto px-6 py-16">
        <p className="text-sm font-bold tracking-wider text-teal-600 uppercase mb-2">
          Mulund, Mumbai | Delivery All Over India
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">{data.heading}</h1>
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="relative">
            {product.highlight && (
              <span className="absolute top-4 left-4 z-10 bg-teal-600 text-white text-sm font-bold px-3 py-1 rounded-full">
                {product.highlight}
              </span>
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={product.image} alt={product.name} className="w-full rounded-2xl shadow-xl object-cover" />
          </div>
          <div>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">{data.intro}</p>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Specifications</h2>
            <ul className="space-y-2 mb-6">
              {product.specs.map((s) => (
                <li key={s} className="text-slate-600 dark:text-slate-300">• {s}</li>
              ))}
            </ul>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Common Uses</h2>
            <ul className="space-y-2 mb-8">
              {data.uses.map((u) => (
                <li key={u} className="text-slate-600 dark:text-slate-300">• {u}</li>
              ))}
            </ul>
            <p className="text-slate-600 dark:text-slate-300 mb-4">
              Rates change daily, so we do not print prices here. Message us on WhatsApp with your size and
              quantity and get today&apos;s rate.
            </p>
            <a
              href={whatsappLink(product)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-teal-600 hover:bg-teal-500 text-white font-bold px-8 py-4 rounded-full shadow-lg transition-colors"
            >
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      </section>
      <section className="container mx-auto px-6 pb-16 max-w-3xl">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {data.faqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold text-slate-900 dark:text-white">{f.q}</h3>
              <p className="text-slate-600 dark:text-slate-300 mt-1">{f.a}</p>
            </div>
          ))}
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-14 mb-4">Other Packaging Products</h2>
        <div className="flex flex-wrap gap-4">
          {others.map((o) => (
            <Link
              key={o.id}
              href={`/${o.id}`}
              className="border border-teal-600 text-teal-700 dark:text-teal-400 font-semibold px-6 py-3 rounded-full hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-colors"
            >
              {o.name}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
