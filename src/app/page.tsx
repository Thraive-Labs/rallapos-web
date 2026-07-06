"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { collection, getDocs, limit, query } from "firebase/firestore";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Gem,
  Gift,
  Leaf,
  Package,
  ShieldCheck,
  Clock3,
  Sparkles,
  Star,
} from "lucide-react";
import { db } from "@/lib/firebase";
import type { PublicProduct } from "@/lib/types";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { Stats } from "@/components/stats";
import { VisualPanel } from "@/components/visual-panel";
import { siteConfig } from "@/lib/site-config";

export default function HomePage() {
  const [featured, setFeatured] = useState<PublicProduct[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const snap = await getDocs(query(collection(db, "public_products"), limit(4)));
        setFeatured(snap.docs.map((d) => ({ id: d.id, ...d.data() } as PublicProduct)));
      } catch {
        // Home page degrades gracefully with no featured section if this fails.
      }
    })();
  }, []);

  return (
    <main className="flex-1">
      <Hero />
      <StoryTeaser />
      <StatsSection />
      <Gallery />
      {featured.length > 0 && <Featured products={featured} />}
      <PhilosophyTeaser />
      <Testimonials />
      <Values />
      <VisitCta />
    </main>
  );
}

const marqueeWords = ["Curated Quality", "Trusted Service", "Locally Rooted", "10+ Years Strong"];

function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-16 sm:pt-24">
      {/* Ambient light + grain, not photography, sets the mood behind the
          text column — reads as editorial rather than a resort-brochure
          full-bleed banner. */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-dot-grid opacity-[0.12]" />
        <div className="absolute -left-40 top-0 h-[440px] w-[440px] rounded-full bg-accent/15 blur-[140px]" />
        <div className="absolute right-0 top-1/4 h-[380px] w-[380px] rounded-full bg-accent-strong/10 blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.5] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.35'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 grid lg:grid-cols-12 gap-y-20 lg:gap-16 items-start">
        <div className="relative lg:col-span-5 min-w-0">
          <span
            aria-hidden
            className="pointer-events-none select-none absolute -left-6 -top-16 font-display text-[11rem] leading-none text-foreground/[0.04] sm:text-[13rem]"
          >
            R
          </span>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative flex items-center gap-3 mb-7"
          >
            <span className="h-px w-8 bg-line-strong" />
            <span className="text-xs sm:text-sm tracking-[0.4em] uppercase text-accent">
              Welcome to
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="relative font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.98] text-gradient-accent break-words"
          >
            {siteConfig.storeName}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="relative mt-7 text-lg sm:text-xl text-muted max-w-md leading-relaxed"
          >
            {siteConfig.tagline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="relative mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/store"
              className="btn-metallic group inline-flex items-center gap-3 rounded-full px-8 py-3.5 text-sm tracking-[0.2em] uppercase text-background transition-transform duration-300 hover:scale-[1.03]"
            >
              Explore the Store
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm tracking-[0.2em] uppercase text-muted hover:text-accent transition-colors"
            >
              Our Story
            </Link>
          </motion.div>
        </div>

        <div className="lg:col-span-7 relative h-[420px] sm:h-[560px] lg:h-[640px]">
          <div
            aria-hidden
            className="absolute -top-6 right-10 h-24 w-24 rounded-2xl border border-line-strong rotate-6 hidden sm:block"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 w-[74%] h-[88%] rounded-[2rem] overflow-hidden border border-line shadow-2xl shadow-accent/10"
          >
            <Image
              src="/images/hero-shelves.jpg"
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24, rotate: -8 }}
            animate={{ opacity: 1, y: 0, rotate: -4 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 bottom-8 sm:bottom-4 w-[52%] sm:w-[48%] aspect-[4/5] rounded-2xl overflow-hidden border-[6px] border-surface shadow-2xl"
          >
            <Image
              src="/images/story-boutique.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, 45vw"
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="absolute right-4 sm:right-8 bottom-0 max-w-[calc(100%-2rem)] sm:max-w-none rounded-2xl border border-line bg-surface/90 backdrop-blur-md px-4 py-3 sm:px-5 sm:py-4 shadow-xl flex items-center gap-2 sm:gap-3"
          >
            <div className="flex gap-0.5 text-accent shrink-0">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} size={13} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <span className="text-[11px] sm:text-xs tracking-[0.05em] text-muted whitespace-normal sm:whitespace-nowrap">
              Trusted by 1000+ customers &middot; 10+ years
            </span>
          </motion.div>
        </div>
      </div>

      <div className="relative mt-20 sm:mt-24 overflow-hidden border-y border-line py-4">
        <motion.div
          className="flex w-max gap-14 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        >
          {[...marqueeWords, ...marqueeWords, ...marqueeWords].map((word, i) => (
            <span
              key={i}
              className="flex items-center gap-14 text-xs tracking-[0.35em] uppercase text-muted"
            >
              {word}
              <span className="h-1 w-1 rounded-full bg-accent/60" />
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function StoryTeaser() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <Reveal>
          <VisualPanel
            src="/images/story-boutique.jpg"
            icon={Sparkles}
            label={siteConfig.storeName}
            className="order-2 md:order-1"
          />
        </Reveal>
        <Reveal delay={0.1} className="order-1 md:order-2">
          <p className="text-xs tracking-[0.3em] uppercase text-accent mb-4">Our Story</p>
          <h2 className="font-display text-3xl sm:text-4xl text-foreground leading-snug mb-5">
            {siteConfig.description}
          </h2>
          <p className="text-muted leading-relaxed mb-6">
            What started as a small, honest store has grown into a name people
            trust &mdash; not because we chased growth, but because we never
            stopped treating every customer like the first one.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent-soft transition-colors"
          >
            Read our full story <ArrowRight size={14} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 border-y border-line">
      <Stats
        items={[
          { value: "10+", label: "Years in Business" },
          { value: "500+", label: "Products Stocked" },
          { value: "1000+", label: "Happy Customers" },
          { value: "100%", label: "Locally Rooted" },
        ]}
      />
    </section>
  );
}

const galleryItems = [
  { icon: Package, label: "Everyday Essentials", src: "/images/gallery-essentials.jpg" },
  { icon: Leaf, label: "Fresh & Seasonal", src: "/images/gallery-fresh.jpg" },
  { icon: Gift, label: "Gifts & Specials", src: "/images/gallery-gifts.jpg" },
  { icon: Sparkles, label: "New Arrivals", src: "/images/gallery-newarrivals.jpg" },
];

function Gallery() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <Reveal>
        <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3 text-center">
          Around the Store
        </p>
        <h2 className="font-display text-3xl sm:text-4xl text-foreground text-center mb-12">
          A Little Bit of Everything
        </h2>
      </Reveal>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {galleryItems.map((item, i) => (
          <Reveal key={item.label} delay={i * 0.08}>
            <VisualPanel
              src={item.src}
              icon={item.icon}
              label={item.label}
              className="aspect-square"
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Featured({ products }: { products: PublicProduct[] }) {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <Reveal>
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3">
              In Store Now
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-foreground">
              A Glimpse of Our Collection
            </h2>
          </div>
          <Link
            href="/store"
            className="hidden sm:inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
          >
            View all <ArrowRight size={14} />
          </Link>
        </div>
      </Reveal>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {products.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.2}>
        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/store"
            className="inline-flex items-center gap-2 text-sm text-accent"
          >
            View all products <ArrowRight size={14} />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

function PhilosophyTeaser() {
  return (
    <section className="relative py-24 overflow-hidden border-y border-line">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />
      </div>
      <Reveal className="relative max-w-3xl mx-auto px-6 text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-accent mb-6">Our Philosophy</p>
        <blockquote className="font-display text-2xl sm:text-3xl text-foreground leading-snug">
          &ldquo;We don&rsquo;t measure success by how much we sell &mdash; we
          measure it by how many customers come back.&rdquo;
        </blockquote>
        <Link
          href="/philosophy"
          className="mt-8 inline-flex items-center gap-2 text-sm text-accent hover:text-accent-soft transition-colors"
        >
          Read what we believe in <ArrowRight size={14} />
        </Link>
      </Reveal>
    </section>
  );
}

const testimonials = [
  {
    quote:
      "The kind of store where they remember what you bought last time and ask how it worked out. That's rare these days.",
    name: "A. Perera",
    role: "Regular Customer",
  },
  {
    quote:
      "Prices are fair and honest, and if something isn't right they make it right without a fuss.",
    name: "N. Fernando",
    role: "Loyal Customer",
  },
  {
    quote:
      "My family has been shopping here for years. It feels less like a transaction and more like visiting people you trust.",
    name: "S. Jayawardena",
    role: "Long-time Customer",
  },
];

function Testimonials() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <Reveal>
        <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3 text-center">
          Word on the Street
        </p>
        <h2 className="font-display text-3xl sm:text-4xl text-foreground text-center mb-12">
          What Our Customers Say
        </h2>
      </Reveal>
      <div className="grid sm:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.1}>
            <div className="h-full rounded-2xl border border-line bg-surface p-7 flex flex-col">
              <div className="flex gap-0.5 text-accent mb-4">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="text-sm text-muted leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-5 text-sm text-foreground">
                {t.name}
                <span className="text-muted"> &middot; {t.role}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const valueItems = [
  {
    icon: Gem,
    title: "Curated Quality",
    body: "Every product on our shelves is chosen for its craftsmanship and lasting value.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Service",
    body: "A personal, dependable experience built on years of relationships with our customers.",
  },
  {
    icon: Clock3,
    title: "Always Ready",
    body: "Stop by during our hours or call ahead — we're happy to set items aside for you.",
  },
];

function Values() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <div className="grid sm:grid-cols-3 gap-10">
        {valueItems.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.1}>
            <div className="text-center sm:text-left">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-full border border-line-strong text-accent mb-5">
                <item.icon size={20} />
              </div>
              <h3 className="font-display text-xl text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function VisitCta() {
  return (
    <section className="relative py-32 overflow-hidden">
      <Image
        src="/images/visit-bridge.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/70 to-black/85" />
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[130px] mix-blend-screen" />
      </div>
      <Reveal className="relative max-w-2xl mx-auto px-6 text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-accent-soft mb-4">Visit Us</p>
        <h2 className="font-display text-3xl sm:text-4xl text-white mb-4">
          {siteConfig.address}
        </h2>
        <p className="text-white/70 mb-10">{siteConfig.hours}</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/store"
            className="btn-metallic group inline-flex items-center gap-3 rounded-full px-8 py-3.5 text-sm tracking-[0.2em] uppercase text-background transition-transform duration-300 hover:scale-[1.03]"
          >
            Browse the Store
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 text-sm tracking-[0.2em] uppercase text-white/70 hover:text-white transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
