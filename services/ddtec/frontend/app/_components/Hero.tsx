"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Package,
  Truck,
  ShieldCheck,
  Boxes,
} from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

const heroSlides = [
  {
    id: 1,
    title: "BOPP Tape &",
    highlightText: "Stretch Film",
    subtitle:
      "2\" & 3\" BOPP tape (60-300 metre) aur 4\"-18\" stretch film (23 & 52 micron) - Mulund, Mumbai se, delivery all over India.",
    badge: "Mulund, Mumbai | Delivery All Over India",
    image:
      "https://images.pexels.com/photos/10834810/pexels-photo-10834810.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ctaPrimaryText: "WhatsApp par Enquiry Karo",
    ctaPrimaryLink:
      "https://wa.me/917777099930?text=Hello%20D%20D%20Tec%2C%20muje%20BOPP%20tape%20%2F%20stretch%20film%20ki%20enquiry%20karni%20hai",
    ctaSecondaryText: "Products Dekho",
    ctaSecondaryLink: "/shop",
  },
  {
    id: 2,
    title: "Apne Brand wala",
    highlightText: "Printed Tape",
    subtitle:
      "Customized printed BOPP tape - single, 2 ya 3 colour printing. 2\" = 72 pcs/box, 3\" = 48 pcs/box.",
    badge: "MOQ Sirf 1 Box",
    image:
      "https://images.pexels.com/photos/9594430/pexels-photo-9594430.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ctaPrimaryText: "WhatsApp par Enquiry Karo",
    ctaPrimaryLink:
      "https://wa.me/917777099930?text=Hello%20D%20D%20Tec%2C%20muje%20customized%20printed%20tape%20ki%20enquiry%20karni%20hai",
    ctaSecondaryText: "Products Dekho",
    ctaSecondaryLink: "/shop",
  },
  {
    id: 3,
    title: "Packaging Material,",
    highlightText: "Ek Hi Jagah",
    subtitle:
      "Manufacturers, e-commerce sellers aur packers ke liye bulk packaging supply - regular orders, sahi rate, time par delivery.",
    badge: "Bulk Orders Welcome",
    image:
      "https://images.pexels.com/photos/6169182/pexels-photo-6169182.jpeg?auto=compress&cs=tinysrgb&w=1600",
    ctaPrimaryText: "WhatsApp par Enquiry Karo",
    ctaPrimaryLink:
      "https://wa.me/917777099930?text=Hello%20D%20D%20Tec%2C%20muje%20bulk%20packaging%20material%20ki%20enquiry%20karni%20hai",
    ctaSecondaryText: "Products Dekho",
    ctaSecondaryLink: "/shop",
  },
];

export default function Hero() {
  const router = useRouter();
  const pathname = usePathname();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [direction, setDirection] = useState(1);
  const touchStartX = useRef<number | null>(null);

  // Parallax mouse position setup
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 50, damping: 20 });
  const mouseY = useSpring(y, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const xPos = (e.clientX / innerWidth - 0.5) * 2;
      const yPos = (e.clientY / innerHeight - 0.5) * 2;
      x.set(xPos);
      y.set(yPos);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [x, y]);

  // Carousel slide change triggers
  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Auto slide timer
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [isPlaying, handleNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev]);

  // Touch Swipe navigation for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 50) handleNext();
    if (diff < -50) handlePrev();
    touchStartX.current = null;
  };

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const sectionPaths = ["/shop", "/who", "/what", "/contact"];
    if (sectionPaths.includes(href)) {
      e.preventDefault();
      const sectionId = href.substring(1);
      if (pathname === "/") {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        sessionStorage.setItem("scroll-target", sectionId);
        router.push("/");
      }
    }
  };

  const currentSlide = heroSlides[currentIndex];

  const backgroundIcons = [
    { Icon: Package, top: "20%", left: "10%", rotate: 15, size: 48, depth: 20 },
    { Icon: Truck, top: "15%", left: "85%", rotate: -20, size: 56, depth: 30 },
    { Icon: ShieldCheck, top: "70%", left: "15%", rotate: 45, size: 52, depth: 15 },
    { Icon: Boxes, top: "80%", left: "80%", rotate: -10, size: 64, depth: 25 },
    { Icon: Package, top: "10%", left: "50%", rotate: 10, size: 40, depth: 10 },
    { Icon: Truck, top: "45%", left: "5%", rotate: -30, size: 48, depth: 35 },
    { Icon: ShieldCheck, top: "50%", left: "90%", rotate: 10, size: 44, depth: 20 },
    { Icon: Boxes, top: "90%", left: "40%", rotate: 20, size: 50, depth: 15 },
  ];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "100%" : "-100%",
      opacity: 0,
      scale: 1.05,
    }),
    center: {
      x: "0%",
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.5 },
        scale: { duration: 6, ease: "linear" as const }, // Gentle Ken Burns effect
      },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? "100%" : "-100%",
      opacity: 0,
      scale: 1.05,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.5 },
      },
    }),
  };

  return (
    <section
      id="home"
      className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center overflow-hidden pt-20 group/hero select-none bg-slate-950"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Image Carousel Layer */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentSlide.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={currentSlide.image}
              alt={currentSlide.title}
              fill
              priority
              className="object-cover object-center"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>

        {/* Gradient Overlays for High Legibility & Dark Theme Polish */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/50 z-10 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-slate-950/80 z-10 pointer-events-none" />
        <div className="absolute inset-0 bg-teal-950/20 mix-blend-overlay z-10 pointer-events-none" />
      </div>

      {/* Floating Parallax Icons */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        {backgroundIcons.map((item, index) => (
          <ParallaxIcon key={index} item={item} mouseX={mouseX} mouseY={mouseY} />
        ))}
      </div>

      {/* Dynamic Progress Bar at top of hero */}
      {isPlaying && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-white/10 z-30 pointer-events-none overflow-hidden">
          <motion.div
            key={currentIndex}
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 6, ease: "linear" }}
            className="h-full bg-teal-500 shadow-[0_0_12px_rgba(20,184,166,0.8)]"
          />
        </div>
      )}

      {/* Headline + CTA overlay */}
      <div className="relative z-20 mx-auto max-w-5xl px-6 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45 }}
          >
            <span className="inline-block rounded-full border border-teal-400/40 bg-teal-500/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-200 backdrop-blur-sm sm:text-sm">
              {currentSlide.badge}
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight text-white drop-shadow-lg sm:text-6xl">
              {currentSlide.title}{" "}
              <span className="text-teal-400">{currentSlide.highlightText}</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-slate-100 drop-shadow sm:text-lg">
              {currentSlide.subtitle}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={currentSlide.ctaPrimaryLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-teal-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-teal-500/30 transition hover:bg-teal-400"
              >
                {currentSlide.ctaPrimaryText}
                <ArrowRight className="size-5" />
              </a>
              <a
                href={currentSlide.ctaSecondaryLink}
                onClick={(e) => handleScroll(e, currentSlide.ctaSecondaryLink)}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                {currentSlide.ctaSecondaryText}
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrow Controls */}
      <button
        onClick={handlePrev}
        aria-label="Previous Slide"
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-slate-900/40 hover:bg-slate-900/80 border border-white/10 hover:border-teal-500/50 text-white/80 hover:text-white backdrop-blur-md transition-all duration-300 hover:scale-110 active:scale-95 group focus:outline-none focus:ring-2 focus:ring-teal-500"
      >
        <ChevronLeft className="size-6 group-hover:-translate-x-0.5 transition-transform" />
      </button>

      <button
        onClick={handleNext}
        aria-label="Next Slide"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-slate-900/40 hover:bg-slate-900/80 border border-white/10 hover:border-teal-500/50 text-white/80 hover:text-white backdrop-blur-md transition-all duration-300 hover:scale-110 active:scale-95 group focus:outline-none focus:ring-2 focus:ring-teal-500"
      >
        <ChevronRight className="size-6 group-hover:translate-x-0.5 transition-transform" />
      </button>
    </section>
  );
}

// Parallax icon helper component
function ParallaxIcon({
  item,
  mouseX,
  mouseY,
}: {
  item: any;
  mouseX: any;
  mouseY: any;
}) {
  const x = useTransform(mouseX, [-1, 1], [-item.depth, item.depth]);
  const y = useTransform(mouseY, [-1, 1], [-item.depth, item.depth]);

  return (
    <motion.div
      className="absolute text-slate-500/20 dark:text-slate-700/30 pointer-events-none hidden sm:block"
      style={{
        left: item.left,
        top: item.top,
        rotate: item.rotate,
        x,
        y,
      }}
    >
      <item.Icon size={item.size} strokeWidth={1.5} />
    </motion.div>
  );
}