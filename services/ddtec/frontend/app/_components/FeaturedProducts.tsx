"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
// TODO (backend baad mein add karenge): Backend API abhi comment ki hui hai.
// Pehle featured products yahan se aate the:
//   // import api from "@/lib/api";
//   // const res = await api.get("/products");
// Abhi wahi hardcoded catalogue data dikh raha hai (catalogueData.ts).
import { catalogueProducts, whatsappLink } from "./catalogueData";

export default function FeaturedProducts() {
    return (
        <section id="featured" className="border-y border-slate-800 bg-slate-900/40 py-16">
            <div className="mx-auto max-w-6xl px-6">
                <h2 className="text-center text-3xl font-bold text-white">
                    Featured Packaging Products
                </h2>
                <p className="mx-auto mt-3 max-w-2xl text-center text-slate-300">
                    BOPP tape, stretch film and customized printed tape with MOQ of just
                    1 box — supplied from Mulund, Mumbai, delivery all over India.
                </p>
                <div className="mt-10 grid gap-6 md:grid-cols-3">
                    {catalogueProducts.map((product) => (
                        <article
                            key={product.id}
                            className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900"
                        >
                            <div className="relative h-44">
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
                            <div className="p-5">
                                <h3 className="text-lg font-bold text-white"><Link href={`/${product.id}`} className="hover:text-teal-400">{product.name}</Link></h3>
                                <p className="mt-1 text-sm text-slate-300">{product.specs.join(" | ")}</p>
                                <a
                                    href={whatsappLink(product)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-teal-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-400"
                                >
                                    Enquire on WhatsApp
                                    <ArrowRight className="size-4" />
                                </a>
                                <Link
                                    href={`/${product.id}`}
                                    className="ml-3 mt-4 inline-flex items-center gap-2 rounded-full border border-teal-500 px-5 py-2.5 text-sm font-semibold text-teal-400 transition hover:bg-teal-900/30"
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
