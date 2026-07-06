"use client";

import { motion } from "framer-motion";
import type { PublicProduct } from "@/lib/types";
import { formatCents } from "@/lib/format";

export function ProductCard({ product }: { product: PublicProduct }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group relative rounded-xl overflow-hidden border border-line bg-surface hover:border-line-strong transition-colors"
    >
      <div className="aspect-square bg-background-2 overflow-hidden relative">
        {product.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element -- external Firebase Storage URLs, arbitrary host
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted/50 text-xs tracking-widest uppercase">
            No photo
          </div>
        )}
        {!product.in_stock && (
          <div className="absolute inset-0 bg-background/70 flex items-center justify-center">
            <span className="text-[11px] tracking-[0.2em] uppercase text-muted border border-line-strong rounded-full px-3 py-1">
              Out of stock
            </span>
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col gap-1">
        <span className="text-sm text-foreground line-clamp-2">{product.name}</span>
        <span className="text-sm text-accent">
          {formatCents(product.price_cents)}{" "}
          <span className="text-muted">/ {product.unit}</span>
        </span>
      </div>
    </motion.div>
  );
}
