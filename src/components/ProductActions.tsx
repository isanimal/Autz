"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { formatPrice } from "@/lib/products";

type ProductActionsProps = {
  price: number;
};

export function ProductActions({ price }: ProductActionsProps) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  return (
    <div className="flex w-full max-w-md flex-col gap-3 sm:flex-row sm:items-center">
      <div className="flex min-h-14 items-center justify-between rounded-full bg-white px-5 text-mahogany shadow-xl">
        <span className="min-w-24 text-sm font-semibold">{formatPrice(price)}</span>
        <div className="flex h-10 min-w-28 items-center justify-between rounded-full border border-mahogany/20 px-3">
          <button
            aria-label="Decrease quantity"
            className="grid h-8 w-8 place-items-center rounded-full hover:bg-mahogany/10"
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
          >
            <Minus size={15} />
          </button>
          <span className="w-7 text-center text-sm font-bold">{quantity}</span>
          <button
            aria-label="Increase quantity"
            className="grid h-8 w-8 place-items-center rounded-full hover:bg-mahogany/10"
            onClick={() => setQuantity((current) => current + 1)}
          >
            <Plus size={15} />
          </button>
        </div>
      </div>
      <button
        className="flex min-h-14 items-center justify-center gap-2 rounded-full bg-mahogany px-8 text-sm font-bold text-white shadow-xl hover:bg-[#3a160d]"
        onClick={() => setAdded(true)}
      >
        <ShoppingBag size={18} />
        {added ? "Added" : "Add to cart"}
      </button>
    </div>
  );
}
