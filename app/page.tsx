"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import {
  Phone,
  ShieldCheck,
  FileCheck2,
  Award,
  Users,
  CheckCircle2,
  ArrowUpRight,
  ChevronLeft,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";

const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];
const BASE_PATH = "/GK";

const HERO_SLIDES = [
  {
    src: `${BASE_PATH}/image/Modern_luxury_home_interior_design_ac889598_2K.jpg`,
    alt: "Modern luxury home interior design and remodeling in Tampa Bay",
    badge: "Florida Licensed · #CGC 1539267",
  },
  {
    src: `${BASE_PATH}/image/Modern_home_indoor_outdoor_trans…_1eafb029_2K.jpg`,
    alt: "Modern home indoor-outdoor transition and patio in Odessa, FL",
    badge: "Odessa & Greater Tampa Bay, FL",
  },
];

const TRUST_BADGES = [
  {
    icon: ShieldCheck,
    title: "Florida Licensed General Contractor",
    subtitle: "License #CGC 1539267",
  },
  {
    icon: FileCheck2,
    title: "Fully Insured",
    subtitle: "General Liability Coverage",
  },
  {
    icon: Award,
    title: "FL Building Code",
    subtitle: "All work code-compliant & permitted",
  },
  {
    icon: Users,
    title: "Trusted Partner",
    subtitle: "Homeowners, PMs & GC subcontracts",
  },
];

const ABOUT_HIGHLIGHTS = [
  "Interior renovations — kitchen & bathroom remodeling",
  "Tile, flooring, finish carpentry",
  "Decks, balconies, pergolas, outdoor structures",
  "Light concrete work & exterior improvements",
  "Framing, architectural elements, structural support",
];

const SERVICE_TABS = [
  {
    id: "carpentry",
    buttonLabel: "Carpentry & Framing",
    title: "Carpentry & Framing",
    description:
      "Structural and finish carpentry, wood framing, architectural features, and all elements from rough structure to final trim.",
    highlights: [
      "Load & non-load-bearing walls",
      "Trim, casing & crown molding",
      "Staircases & guardrails",
      "Decks & balconies",
    ],
    image: `${BASE_PATH}/image/13.jpg`,
    imageAlt: "Carpentry and framing work by GK Construction Group",
  },
  {
    id: "interior-finishes",
    buttonLabel: "Interior Finishes",
    title: "Interior Finishes",
    description:
      "Complete interior renovation and finishing — from subfloor preparation to the final fixture, every detail executed with precision.",
    highlights: [
      "Kitchen & bathroom remodeling",
      "Tile, vinyl plank & flooring",
      "Waterproofing & underlayment",
      "Cabinets, countertops & fixtures",
    ],
    image: `${BASE_PATH}/image/13.jpg`,
    imageAlt: "Interior finishes and remodeling by GK Construction Group",
  },
  {
    id: "exterior-concrete",
    buttonLabel: "Exterior & Concrete",
    title: "Exterior & Concrete",
    description:
      "Outdoor structures, exterior improvements, and light concrete work to enhance your property's functionality and curb appeal.",
    highlights: [
      "Pergolas & shade structures",
      "Siding, soffit, fascia & fencing",
      "Walkways, pads & flatwork",
      "Concrete patching & leveling",
    ],
    image: `${BASE_PATH}/image/13.jpg`,
    imageAlt: "Exterior structures and light concrete work by GK Construction Group",
  },
  {
    id: "remodeling",
    buttonLabel: "Kitchens & Baths",
    title: "Kitchens & Baths",
    description:
      "Thoughtful layouts, durable moisture protection, and clean finish carpentry for residential and light commercial remodeling across Tampa Bay.",
    highlights: [
      "Full room refresh & updates",
      "Shower waterproofing & tile",
      "Cabinet & vanity installation",
      "FL Building Code compliant",
    ],
    image: `${BASE_PATH}/image/13.jpg`,
    imageAlt: "Kitchen and bath remodeling by GK Construction Group",
  },
  {
    id: "outdoor-living",
    buttonLabel: "Outdoor Structures",
    title: "Outdoor Structures",
    description:
      "Built for Florida indoor–outdoor living with sturdy framing, weather-ready materials, and clean finishes that complement your home.",
    highlights: [
      "Wood or composite pergolas",
      "Decks, stairs & balconies",
      "Outdoor shade & trim",
      "Licensed & insured execution",
    ],
    image: `${BASE_PATH}/image/13.jpg`,
    imageAlt: "Outdoor structures by GK Construction Group",
  },
  {
    id: "gc-support",
    buttonLabel: "PM & GC Support",
    title: "PM & GC Support",
    description:
      "Reliable execution for homeowners, property managers, and general contractors — on schedule, coordinated with licensed trades when needed.",
    highlights: [
      "Clear scope & communication",
      "Subcontract & PM coordination",
      "Punch-list & finish corrections",
      "Odessa & Greater Tampa Bay",
    ],
    image: `${BASE_PATH}/image/13.jpg`,
    imageAlt: "Project management and general contractor support",
  },
];

const FULL_WORK_LIST = [
  {
    category: "Carpentry, Framing & Architectural Elements",
    subtitle: "Interior and exterior carpentry",
    items: [
      "Wood framing (load-bearing and non-load-bearing walls)",
      "Soffits, bulkheads, and architectural framing features",
      "Blocking and backing for cabinets, fixtures, and equipment",
      "Finish carpentry: trim, casing, baseboards, crown molding",
      "Interior/Exterior door and hardware installation",
      "Window installation (replacement, non-impact)",
      "Staircase repair, construction and installation",
      "Balcony construction, repair, and finishing",
      "Deck construction and repairs",
      "Handrail and guardrail installation",
    ],
  },
  {
    category: "Interior Finishes",
    subtitle: "Interior remodeling and finishing",
    items: [
      "Ceramic, porcelain, and natural stone tile installation",
      "Tile: floors, walls, backsplashes, showers",
      "Vinyl plank and laminate flooring",
      "Subfloor repair, preparation and leveling",
      "Surface preparation and underlayment",
      "Waterproofing membranes",
      "Grouting, sealing, tile repair, and finish corrections",
      "Cabinet and vanity installation",
      "Countertop installation",
      "Fixture installation",
    ],
  },
  {
    category: "Exterior Improvements & Light Concrete Work",
    subtitle: "Exterior remodeling and improvements",
    items: [
      "Pergolas and gazebos (wood or composite)",
      "Decorative and functional outdoor shade structures",
      "Decks, staircases, balconies",
      "Siding, soffit, and fascia repair and replacement",
      "Fence installation and repair",
      "Small-scale concrete placement and patching",
      "Walkways, sidewalks, pads, curbs, and minor flatwork",
      "Concrete grinding, leveling, and replacement",
      "Formwork for minor concrete applications",
      "Surface repairs",
    ],
  },
];

function formatScopeLine(line: string) {
  const colonIdx = line.indexOf(":");
  if (colonIdx > 0 && colonIdx < 36) {
    return (
      <>
        <span className="font-semibold text-neutral-950">
          {line.slice(0, colonIdx + 1)}
        </span>
        {line.slice(colonIdx + 1)}
      </>
    );
  }
  const parenIdx = line.indexOf("(");
  if (parenIdx > 0 && parenIdx < 42) {
    return (
      <>
        <span className="font-semibold text-neutral-950">
          {line.slice(0, parenIdx).trim()}
        </span>{" "}
        <span className="text-neutral-500">{line.slice(parenIdx)}</span>
      </>
    );
  }
  return <span className="font-medium text-neutral-800">{line}</span>;
}

export default function HomePage() {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const [slideIndex, setSlideIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeServiceId, setActiveServiceId] = useState(SERVICE_TABS[0].id);
  const [formData, setFormData] = useState({
    name: "",
    phoneOrEmail: "",
    service: "Kitchen & Bathroom Remodeling",
    details: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [scopeTab, setScopeTab] = useState<"all" | string>("all");
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

  const toggleGroupExpand = (id: string) => {
    setExpandedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const lastWorkBlockRef = useRef<HTMLDivElement>(null);
  const fullListRef = useRef<HTMLElement>(null);

  const [scopeTrackY, setScopeTrackY] = useState("0%");

  useEffect(() => {
    const updateScopeScroll = () => {
      const el = fullListRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) {
        setScopeTrackY("0%");
        return;
      }
      const rawProgress = -rect.top / totalScrollable;
      const clamped = Math.max(0, Math.min(1, rawProgress));
      const pct = -(clamped * 66);
      setScopeTrackY(`${pct.toFixed(2)}%`);
    };

    updateScopeScroll();
    window.addEventListener("scroll", updateScopeScroll, { passive: true });
    window.addEventListener("resize", updateScopeScroll);
    return () => {
      window.removeEventListener("scroll", updateScopeScroll);
      window.removeEventListener("resize", updateScopeScroll);
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const { scrollYProgress: heroProgress } = useScroll();
  const sliderImgY = useTransform(heroProgress, [0, 1], ["-4%", "14%"]);
  const sliderImgScale = useTransform(heroProgress, [0, 1], [1.05, 1.14]);
  const floatingCardY = useTransform(heroProgress, [0, 1], [0, -36]);

  const { scrollYProgress: aboutProgress } = useScroll();
  const aboutCardY = useTransform(aboutProgress, [0, 1], [24, -24]);

  const { scrollYProgress: lastWorkProgress } = useScroll({
    target: lastWorkBlockRef,
    offset: ["start end", "end start"],
  });
  const contactRevealY = useTransform(lastWorkProgress, [0.35, 0.9], [48, 0]);
  const contactRevealOpacity = useTransform(lastWorkProgress, [0.3, 0.85], [0.65, 1]);

  const handleSelectWorkItem = (categoryTitle: string, workItem: string) => {
    const mappedService = categoryTitle.includes("Interior Finishes")
      ? "Interior Finishes, Tile & Flooring"
      : categoryTitle.includes("Exterior")
      ? "Light Concrete & Exterior Improvements"
      : "Carpentry & Framing";

    setFormData((prev) => ({
      ...prev,
      service: mappedService,
      details: prev.details
        ? `${prev.details}\n• ${workItem}`
        : `Scope item: ${workItem}`,
    }));

    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const currentService =
    SERVICE_TABS.find((s) => s.id === activeServiceId) || SERVICE_TABS[0];

  return (
    <div className="min-h-screen bg-[#f6f5f2] text-neutral-900">
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: "0%" }}
        className="fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-neutral-950"
      />

      <motion.header
        initial={{ y: -14, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: EASE_SMOOTH }}
        className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/90 backdrop-blur-md"
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a
            href="#"
            onClick={() => setMobileMenuOpen(false)}
            className="font-[family-name:var(--font-plus-jakarta)] text-base font-bold tracking-tight text-neutral-950 sm:text-lg"
          >
            GK Construction Group
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-neutral-600 md:flex">
            {[
              { href: "#services", label: "Services" },
              { href: "#full-list", label: "Work List" },
              { href: "#about", label: "About" },
              { href: "#contact", label: "Contact" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 transition hover:text-neutral-950"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-neutral-950 transition-all duration-300 ease-out group-hover:w-full" />
              </a>
            ))}
          </nav>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2, ease: EASE_SMOOTH }}
            className="hidden items-center gap-2 rounded-full bg-neutral-950 py-1.5 pr-1.5 pl-4 text-xs font-semibold text-white transition hover:bg-neutral-800 sm:text-sm md:inline-flex"
          >
            <span>Get estimate</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-neutral-950">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-950 transition hover:bg-neutral-100 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: EASE_SMOOTH }}
              className="overflow-hidden border-t border-neutral-200/80 bg-white md:hidden"
            >
              <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
                {[
                  { href: "#services", label: "Services" },
                  { href: "#full-list", label: "Work List" },
                  { href: "#about", label: "About" },
                  { href: "#contact", label: "Contact" },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl px-3 py-2.5 text-sm font-medium text-neutral-800 transition hover:bg-neutral-100"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 inline-flex items-center justify-between rounded-xl bg-neutral-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
                >
                  <span>Get estimate</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Full-Width Top Slider + Floating Overlay Card with Parallax */}
      <section ref={heroRef} className="pb-10 sm:pb-14">
        <div className="relative h-[560px] w-full overflow-hidden border-b border-neutral-950/10 bg-neutral-900 sm:h-[660px] lg:h-[740px]">
          <motion.div
            style={{ y: sliderImgY, scale: sliderImgScale }}
            className="absolute inset-0 will-change-transform"
          >
            <AnimatePresence initial={false} mode="sync">
              <motion.img
                key={HERO_SLIDES[slideIndex].src}
                src={HERO_SLIDES[slideIndex].src}
                alt={HERO_SLIDES[slideIndex].alt}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 1.2, ease: EASE_SMOOTH }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
          </motion.div>

          <div className="absolute top-4 right-4 z-20 flex items-center gap-2 sm:top-6 sm:right-8">
            <div className="mr-1 flex items-center gap-1.5 rounded-full bg-neutral-950/60 px-3 py-2 backdrop-blur-md">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === slideIndex
                      ? "w-6 bg-white"
                      : "w-2 bg-white/45 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous photo"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-neutral-950 shadow-xs backdrop-blur-md transition hover:bg-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next photo"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-neutral-950 shadow-xs backdrop-blur-md transition hover:bg-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <motion.div
            style={{ y: floatingCardY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE_SMOOTH }}
            className="relative z-10 mx-auto flex h-full max-w-6xl items-end px-4 py-5 sm:px-6 sm:py-8"
          >
            <div className="w-full max-w-xl rounded-2xl border border-white/70 bg-[#faf9f6]/95 p-6 shadow-xl backdrop-blur-md sm:p-8">
              <h1 className="font-[family-name:var(--font-plus-jakarta)] text-3xl font-bold tracking-tight text-neutral-950 sm:text-5xl">
                Your Vision. Our Construction.
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
                GK Construction Group LLC provides residential &amp; light
                commercial construction, remodeling, and exterior improvements
                throughout the Tampa Bay area.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <motion.a
                    href="#contact"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.2, ease: EASE_SMOOTH }}
                    className="inline-flex items-center gap-2 rounded-full bg-neutral-950 py-1.5 pr-1.5 pl-4 text-xs font-semibold text-white transition hover:bg-neutral-800 sm:text-sm"
                  >
                    <span>Get estimate</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-neutral-950">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </motion.a>

                  <a
                    href="tel:8133168251"
                    className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-900 transition hover:border-neutral-950 sm:text-sm"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    (813) 316-8251
                  </a>
                </div>

                <div className="text-right">
                  <p className="text-xs font-bold text-neutral-950">
                    #CGC 1539267
                  </p>
                  <p className="text-[11px] text-neutral-500">
                    Odessa · Tampa Bay, FL
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trust Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: EASE_SMOOTH }}
          className="mx-auto mt-6 max-w-6xl px-4 sm:px-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_BADGES.map((badge, index) => {
              const Icon = badge.icon;
              return (
                <motion.div
                  key={badge.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.07,
                    ease: EASE_SMOOTH,
                  }}
                  whileHover={{ y: -3 }}
                  className="rounded-2xl border border-neutral-950/10 bg-[#faf9f6] p-5 transition-shadow duration-300 hover:bg-white hover:shadow-md"
                >
                  <Icon className="h-5 w-5 text-neutral-900" />
                  <p className="mt-3 text-sm font-semibold text-neutral-950">
                    {badge.title}
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">{badge.subtitle}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* Our Services */}
      <motion.section
        id="services"
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.7, ease: EASE_SMOOTH }}
        className="border-t border-neutral-950/10 bg-[#efede8] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: EASE_SMOOTH }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="font-[family-name:var(--font-plus-jakarta)] text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl">
              Our Services
            </h2>
            <p className="mt-4 text-base text-neutral-600">
              Full-scope construction and remodeling services for residential and
              commercial projects across the Tampa Bay area.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_SMOOTH }}
            className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          >
            {SERVICE_TABS.map((tab) => {
              const isSelected = tab.id === activeServiceId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveServiceId(tab.id)}
                  className={`rounded-xl border px-5 py-3 text-sm font-semibold transition-all ${
                    isSelected
                      ? "border-neutral-950 bg-neutral-950 text-white shadow-sm"
                      : "border-neutral-950/15 bg-[#faf9f6] text-neutral-700 hover:border-neutral-950/40 hover:bg-white hover:text-neutral-950"
                  }`}
                >
                  {tab.buttonLabel}
                </button>
              );
            })}
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentService.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: EASE_SMOOTH }}
              className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12"
            >
              <div className="flex flex-col justify-between rounded-3xl border border-neutral-950/10 bg-[#faf9f6] p-7 shadow-2xs sm:p-10 lg:col-span-5">
                <div>
                  <h3 className="font-[family-name:var(--font-plus-jakarta)] text-3xl font-bold tracking-tight text-neutral-950">
                    {currentService.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-neutral-600">
                    {currentService.description}
                  </p>

                  <div className="mt-7 grid grid-cols-1 gap-2.5 border-t border-neutral-950/10 pt-6 sm:grid-cols-2">
                    {currentService.highlights.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 rounded-xl border border-neutral-950/10 bg-white px-3 py-2 text-xs font-medium text-neutral-800"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-neutral-900" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-2">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-3 text-xs font-semibold text-white transition hover:bg-neutral-800 sm:text-sm"
                  >
                    <span>Get estimate</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="relative min-h-[340px] overflow-hidden rounded-3xl border border-neutral-950/10 bg-neutral-900 shadow-2xs sm:min-h-[440px] lg:col-span-7">
                <img
                  src={currentService.image}
                  alt={currentService.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.section>

      {/* Full List of Work — Sticky Header + Sequential Scroll 01 -> 03 */}
      <section
        ref={fullListRef}
        id="full-list"
        className="relative border-t border-neutral-200 bg-white lg:h-[240vh]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:sticky lg:top-16 lg:flex lg:h-[calc(100vh-4rem)] lg:flex-col lg:justify-between lg:py-10">
          {/* Sticky Header Block */}
          <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
                FULL LIST OF WORK
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
                Comprehensive scope of work
              </h2>
              <p className="mt-2.5 text-sm text-neutral-600 sm:text-base">
                A comprehensive overview of all services performed and managed by GK
                Construction Group LLC. Click any item to add it to your estimate
                request.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-4 text-xs font-medium text-neutral-500">
              <span className="rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 font-semibold text-neutral-800">
                {FULL_WORK_LIST.reduce((acc, g) => acc + g.items.length, 0)} Scope Items
              </span>
              <span>FL Building Code</span>
            </div>
          </div>

          {/* Scrollable Categories Viewport (01 -> 03) */}
          <div className="mt-8 overflow-hidden lg:mt-6 lg:flex-1">
            <motion.div
              style={{ transform: `translateY(${scopeTrackY})` }}
              className="divide-y divide-neutral-200 will-change-transform"
            >
              {FULL_WORK_LIST.map((group, idx) => (
                <div
                  key={group.category}
                  className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:gap-10 lg:py-9"
                >
                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-3">
                      <span className="font-[family-name:var(--font-plus-jakarta)] text-xs font-bold tracking-widest text-neutral-400">
                        0{idx + 1}
                      </span>
                      <span className="h-px w-8 bg-neutral-300" />
                      <span className="text-xs font-semibold text-neutral-500">
                        {group.items.length} items
                      </span>
                    </div>
                    <h3 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-2xl font-bold tracking-tight text-neutral-950">
                      {group.category}
                    </h3>
                    <p className="mt-1.5 text-sm text-neutral-500">
                      {group.subtitle}
                    </p>
                  </div>

                  <div className="lg:col-span-8">
                    <ul className="grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                      {group.items.map((workItem) => (
                        <li
                          key={workItem}
                          className="text-sm leading-snug text-neutral-700"
                        >
                          {workItem}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Ready to Start Your Project + Contact */}
      <motion.section
        id="contact"
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.7, ease: EASE_SMOOTH }}
        className="bg-neutral-950 py-20 text-white sm:py-24"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: EASE_SMOOTH }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              Free Consultation &amp; Estimate
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Ready to Start Your Project?
            </h2>
            <p className="mt-5 text-base leading-relaxed text-neutral-300">
              Contact us today for a free consultation and estimate. Serving
              Odessa, Tampa, and the greater Tampa Bay area.
            </p>

            <div className="mt-8">
              <motion.a
                href="tel:8133168251"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: EASE_SMOOTH }}
                className="inline-flex items-center gap-3 rounded-2xl border border-neutral-800 bg-neutral-900 px-6 py-4 font-[family-name:var(--font-plus-jakarta)] text-2xl font-bold tracking-tight text-white transition hover:border-neutral-600 sm:text-3xl"
              >
                <Phone className="h-6 w-6 text-neutral-300" />
                (813) 316-8251
              </motion.a>
            </div>

            <div className="mt-8 space-y-1 text-xs text-neutral-400">
              <p>GK Construction Group LLC · License #CGC 1539267</p>
              <p>Odessa, FL 33556 · Greater Tampa Bay Area</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE_SMOOTH }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, ease: EASE_SMOOTH }}
                    className="py-10 text-center"
                  >
                    <CheckCircle2 className="mx-auto h-10 w-10 text-white" />
                    <h3 className="mt-4 font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-white">
                      Request Received
                    </h3>
                    <p className="mt-2 text-sm text-neutral-300">
                      Thank you for contacting GK Construction Group LLC. You can also
                      call us directly at{" "}
                      <a href="tel:8133168251" className="underline">
                        (813) 316-8251
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 rounded-full border border-neutral-700 px-5 py-2 text-xs font-semibold text-white transition hover:bg-neutral-800"
                    >
                      Send another inquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-xs font-medium text-neutral-300">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="John Smith"
                        className="mt-1.5 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white placeholder-neutral-500 transition focus:border-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-neutral-300">
                        Phone or Email
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.phoneOrEmail}
                        onChange={(e) =>
                          setFormData({ ...formData, phoneOrEmail: e.target.value })
                        }
                        placeholder="(813) 000-0000 or name@example.com"
                        className="mt-1.5 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white placeholder-neutral-500 transition focus:border-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-neutral-300">
                        Project Type
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) =>
                          setFormData({ ...formData, service: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white transition focus:border-white focus:outline-none"
                      >
                        <option>Kitchen &amp; Bathroom Remodeling</option>
                        <option>Carpentry &amp; Framing</option>
                        <option>Interior Finishes, Tile &amp; Flooring</option>
                        <option>Decks, Pergolas &amp; Outdoor Structures</option>
                        <option>Light Concrete &amp; Exterior Improvements</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-neutral-300">
                        Project Details &amp; Location (Odessa / Tampa Bay)
                      </label>
                      <textarea
                        rows={3}
                        value={formData.details}
                        onChange={(e) =>
                          setFormData({ ...formData, details: e.target.value })
                        }
                        placeholder="Tell us about your project, timeline, and city..."
                        className="mt-1.5 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white placeholder-neutral-500 transition focus:border-white focus:outline-none"
                      />
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.15, ease: EASE_SMOOTH }}
                      className="w-full rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-200"
                    >
                      Get Free Estimate
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <motion.footer
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, ease: EASE_SMOOTH }}
        className="border-t border-neutral-800 bg-neutral-950 py-8 text-xs text-neutral-400"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <p>© 2026 GK Construction Group LLC. All rights reserved.</p>
          <p>License #CGC 1539267 · Odessa, FL 33556</p>
        </div>
      </motion.footer>
    </div>
  );
}
