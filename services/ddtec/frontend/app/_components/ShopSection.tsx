"use client";

import React, { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
// TODO (backend baad mein add karenge): Backend APIs abhi comment ki hui hain.
// Pehle yahan se products/categories API se aate the:
//   // import api from "@/lib/api";
//   // const [productsRes, categoriesRes] = await Promise.all([
//   //     api.get('/products'),
//   //     api.get('/categories')
//   // ]);
// Abhi hardcoded catalogue data use ho raha hai (catalogueData.ts).
// Backend ready hone par API wapas chalu karke wahi data wahan se lena hai.
import { catalogueProducts, whatsappLink } from "./catalogueData";

function ShopSectionContent() {
    return (
        <section id="shop" className="py-16 sm:py-20 bg-white dark:bg-slate-950">
            <div className="mx-auto max-w-6xl px-6">
                <div className="text-center">
                    <span className="inline-block rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-600 dark:text-teal-300">
                        Mulund, Mumbai | Delivery All Over India
                    </span>
                    <h2 className="mt-5 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                        Our Packaging Products
                    </h2>
                    <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
                        Rates change daily, so we do not print prices here. Tap Enquire on
                        WhatsApp and get today&apos;s rate for your size and quantity.
                    </p>
                </div>

                <div className="mt-12 grid gap-8 md:grid-cols-3">
                    {catalogueProducts.map((product) => (
                        <article
                            key={product.id}
                            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
                        >
                            <div className="relative h-52">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />
                                {product.highlight && (
                                    <span className="absolute left-4 top-4 rounded-full bg-teal-500 px-3 py-1 text-xs font-bold text-white shadow">
                                        {product.highlight}
                                    </span>
                                )}
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                    <Link href={`/${product.id}`} className="hover:text-teal-600">{product.name}</Link>
                                </h3>
                                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                                    {product.tagline}
                                </p>
                                <ul className="mt-4 space-y-2">
                                    {product.specs.map((spec) => (
                                        <li
                                            key={spec}
                                            className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200"
                                        >
                                            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-teal-500" />
                                            {spec}
                                        </li>
                                    ))}
                                </ul>
                                <a
                                    href={whatsappLink(product)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-500 px-6 py-3 font-semibold text-white shadow-lg shadow-teal-500/25 transition hover:bg-teal-400"
                                >
                                    Enquire on WhatsApp
                                    <ArrowRight className="size-5" />
                                </a>
                                <Link
                                    href={`/${product.id}`}
                                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-teal-600 px-6 py-3 font-semibold text-teal-700 transition hover:bg-teal-50 dark:text-teal-400 dark:hover:bg-teal-900/20"
                                >
                                    View Details
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default function ShopSection() {
    return (
        <Suspense fallback={null}>
            <ShopSectionContent />
        </Suspense>
    );
}
