"use client";

import { use, useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { db } from "@/lib/firebase";
import type { PublicReceipt } from "@/lib/types";
import { formatCents, formatTimestamp } from "@/lib/format";

export default function ReceiptPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [receipt, setReceipt] = useState<PublicReceipt | null | undefined>(undefined);

  useEffect(() => {
    (async () => {
      const snap = await getDoc(doc(db, "public_receipts", id));
      setReceipt(snap.exists() ? (snap.data() as PublicReceipt) : null);
    })();
  }, [id]);

  if (receipt === undefined) {
    return (
      <main className="flex-1 max-w-md w-full mx-auto px-6 py-24 text-center">
        <p className="text-sm text-muted">Loading receipt…</p>
      </main>
    );
  }

  if (receipt === null) {
    return (
      <main className="flex-1 max-w-md w-full mx-auto px-6 py-24 text-center">
        <p className="text-sm text-red-400">
          Receipt not found. Double-check the link from your order-confirmation
          text.
        </p>
      </main>
    );
  }

  return (
    <main className="flex-1 max-w-md w-full mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-2xl border border-line bg-surface p-8"
      >
        <div className="flex items-center gap-2 text-accent mb-6">
          <CheckCircle2 size={18} />
          <span className="text-xs tracking-[0.25em] uppercase">Order Confirmed</span>
        </div>

        <h1 className="font-display text-2xl text-foreground">{receipt.store_name}</h1>
        {(receipt.store_address || receipt.store_phone) && (
          <p className="text-xs text-muted mt-1">
            {[receipt.store_address, receipt.store_phone].filter(Boolean).join(" · ")}
          </p>
        )}

        <div className="mt-6 text-xs text-muted flex justify-between border-t border-line pt-4">
          <span>Receipt {receipt.short_id}</span>
          <span>{formatTimestamp(receipt.created_at)}</span>
        </div>

        {receipt.customer_first_name && (
          <p className="mt-4 text-sm text-foreground">
            Thank you, {receipt.customer_first_name}!
          </p>
        )}

        <table className="w-full mt-4 text-sm">
          <thead>
            <tr className="text-left text-muted border-b border-line">
              <th className="py-2 font-normal">Item</th>
              <th className="py-2 font-normal text-center">Qty</th>
              <th className="py-2 font-normal text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {receipt.items.map((item, i) => (
              <tr key={i} className="border-b border-line/60">
                <td className="py-2 text-foreground">{item.product_name}</td>
                <td className="py-2 text-center text-muted">{item.quantity}</td>
                <td className="py-2 text-right text-foreground">
                  {formatCents(item.line_total_cents)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-4 space-y-1.5 text-sm">
          <div className="flex justify-between text-muted">
            <span>Subtotal</span>
            <span>{formatCents(receipt.subtotal_cents)}</span>
          </div>
          {receipt.discount_cents > 0 && (
            <div className="flex justify-between text-muted">
              <span>Discount</span>
              <span>- {formatCents(receipt.discount_cents)}</span>
            </div>
          )}
          <div className="flex justify-between font-semibold text-base pt-2 border-t border-line text-foreground">
            <span>Total</span>
            <span className="text-accent">{formatCents(receipt.total_cents)}</span>
          </div>
          <div className="flex justify-between text-muted">
            <span>Payment</span>
            <span className="capitalize">{receipt.payment_method}</span>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
