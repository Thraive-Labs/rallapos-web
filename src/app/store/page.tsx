"use client";

import { useEffect, useMemo, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { db } from "@/lib/firebase";
import type { Category, PublicProduct } from "@/lib/types";
import { ProductCard } from "@/components/product-card";
import { PageHeader } from "@/components/page-header";

type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";

export default function StorePage() {
  const [products, setProducts] = useState<PublicProduct[] | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCategoryId, setActiveCategoryId] = useState<string | "all">("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("featured");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [productsSnap, categoriesSnap] = await Promise.all([
          getDocs(collection(db, "public_products")),
          getDocs(query(collection(db, "categories"), orderBy("position"))),
        ]);
        setProducts(
          productsSnap.docs.map((d) => ({ id: d.id, ...d.data() } as PublicProduct))
        );
        setCategories(
          categoriesSnap.docs
            .map((d) => ({ id: d.id, ...d.data() } as Category))
            .filter((c) => c.is_active)
        );
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to load products.");
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    if (!products) return [];
    let result = products;
    if (activeCategoryId !== "all") {
      result = result.filter((p) => p.category_id === activeCategoryId);
    }
    if (inStockOnly) {
      result = result.filter((p) => p.in_stock);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter((p) => p.name.toLowerCase().includes(q));
    }
    const sorted = [...result];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price_cents - b.price_cents);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price_cents - a.price_cents);
        break;
      case "name-asc":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }
    return sorted;
  }, [products, activeCategoryId, inStockOnly, search, sort]);

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-14">
      <PageHeader
        eyebrow="Catalog"
        title="The Store"
        description="Browse what's in store. Visit us or call ahead to purchase — this page is for browsing only, not online ordering."
      />

      {error && (
        <p className="text-sm text-red-400 mb-6" role="alert">
          {error}
        </p>
      )}

      {/* Search + sort + mobile filter toggle */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products…"
            className="w-full bg-surface border border-line rounded-full pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:outline-none focus:border-accent transition-colors"
          />
        </div>
        <div className="relative">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="appearance-none bg-surface border border-line rounded-full pl-4 pr-9 py-2.5 text-sm text-foreground focus:outline-none focus:border-accent transition-colors cursor-pointer"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A–Z</option>
          </select>
          <ChevronDown
            size={14}
            className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-accent"
          />
        </div>
        <button
          onClick={() => setFiltersOpen((v) => !v)}
          className="sm:hidden flex items-center justify-center gap-2 bg-surface border border-line rounded-full px-4 py-2.5 text-sm text-foreground"
        >
          <SlidersHorizontal size={15} />
          Filters
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-10">
        {/* Filters sidebar */}
        <AnimatePresence>
          {(filtersOpen || true) && (
            <motion.aside
              initial={false}
              className={`sm:!block sm:!h-auto sm:opacity-100 ${
                filtersOpen ? "block" : "hidden"
              }`}
            >
              <div className="flex items-center justify-between mb-3 sm:hidden">
                <span className="text-xs tracking-[0.2em] uppercase text-muted">
                  Filters
                </span>
                <button onClick={() => setFiltersOpen(false)} aria-label="Close filters">
                  <X size={16} className="text-muted" />
                </button>
              </div>

              <div className="mb-6">
                <p className="text-xs tracking-[0.2em] uppercase text-muted mb-3">
                  Category
                </p>
                <div className="flex flex-col gap-1.5">
                  <CategoryOption
                    label="All Categories"
                    active={activeCategoryId === "all"}
                    onClick={() => setActiveCategoryId("all")}
                  />
                  {categories.map((c) => (
                    <CategoryOption
                      key={c.id}
                      label={c.name}
                      active={activeCategoryId === c.id}
                      onClick={() => setActiveCategoryId(c.id)}
                    />
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm text-muted cursor-pointer">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="accent-[var(--color-accent)]"
                />
                In stock only
              </label>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Grid */}
        <div>
          {products === null && !error && (
            <p className="text-sm text-muted">Loading products…</p>
          )}

          {products !== null && filtered.length === 0 && (
            <p className="text-sm text-muted">No products match your filters.</p>
          )}

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {filtered.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(i, 8) * 0.04 }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

function CategoryOption({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`text-left text-sm px-3 py-1.5 rounded-lg transition-colors ${
        active
          ? "bg-surface-2 text-accent border border-line-strong"
          : "text-muted hover:text-foreground border border-transparent"
      }`}
    >
      {label}
    </button>
  );
}
