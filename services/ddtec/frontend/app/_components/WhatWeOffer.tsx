"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Package, Layers, Printer, Boxes, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const tools = [
  {
    icon: <Package className="size-8 text-teal-100" />,
    title: "BOPP Tape",
    href: "/bopp-tape",
    desc: "2\" & 3\" width, 60-300 metres, 38-55 micron for strong carton sealing.",
    bg: "bg-teal-500"
  },
  {
    icon: <Layers className="size-8 text-emerald-100" />,
    title: "Stretch Film",
    href: "/stretch-film",
    desc: "4\" to 18\" width, 23 & 52 micron, transparent and black for pallet wrapping.",
    bg: "bg-emerald-500"
  },
  {
    icon: <Printer className="size-8 text-cyan-100" />,
    title: "Customized Printed Tape",
    href: "/customized-printed-tape",
    desc: "Your logo on every carton. Single, 2 or 3 colour printing, MOQ just 1 box.",
    bg: "bg-cyan-500"
  },
  {
    icon: <Boxes className="size-8 text-blue-100" />,
    title: "Bulk Packaging Supply",
    href: "/#shop",
    desc: "Regular bulk supply from Mulund, Mumbai with delivery all over India.",
    bg: "bg-blue-500"
  },
];

import { useRouter, usePathname } from "next/navigation";

const WhatWeOffer: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#")) {
      e.preventDefault();
      const elementId = href.replace("/#", "");
      if (pathname === "/") {
        const element = document.getElementById(elementId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        router.push(`/?target=${elementId}`);
      }
    }
  };

  return (
    <section id="what" className="py-24 bg-slate-50 dark:bg-slate-900 overflow-hidden relative">
      {/* Background patterns */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-teal-500/5 rounded-full blur-[100px] -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4"
          >
            What We Offer
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-slate-400 text-lg"
          >
            Packaging material for manufacturers, e-commerce sellers and packers.
          </motion.p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="group relative bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-100 dark:border-slate-700 overflow-hidden"
            >
              <div className={cn("absolute -top-10 -right-10 size-32 rounded-full opacity-20 transition-transform group-hover:scale-150 blur-2xl", tool.bg)} />

              <div className={cn("inline-flex p-4 rounded-xl shadow-lg mb-6 relative z-10", tool.bg)}>
                {tool.icon}
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 relative z-10">
                {tool.title}
              </h3>

              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 relative z-10 h-14">
                {tool.desc}
              </p>

              <Link
                href={tool.href}
                onClick={(e) => handleScroll(e, tool.href)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-teal-600 dark:text-teal-400 group-hover:text-teal-500 transition-colors relative z-10"
              >
                View Products <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div >
    </section >
  );
};

export default WhatWeOffer;