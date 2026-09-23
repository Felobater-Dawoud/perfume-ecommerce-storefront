"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import type { CartLine } from "@/features/cart/types/cart.types";
import {
  getCartLineGiftWrap,
  getCartLineVariant,
} from "@/features/cart/utils/cart.utils";

type CartItemProps = {
  line: CartLine;
  onIncrement: (lineId: string) => void;
  onDecrement: (lineId: string) => void;
  onRemove: (lineId: string) => void;
};

export function CartItem({
  line,
  onIncrement,
  onDecrement,
  onRemove,
}: CartItemProps) {
  const variant = getCartLineVariant(line);
  const giftWrap = getCartLineGiftWrap(line);
  const lineTotal = line.price * line.quantity;

  return (
    <article className="flex flex-col gap-4 rounded-lg border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4">
        {line.image ? (
          <div className="relative h-20 w-20 overflow-hidden rounded-md bg-zinc-100">
            <Image src={line.image} alt={line.name} fill className="object-cover" />
          </div>
        ) : null}
        <div>
          <h2 className="font-medium">{line.name}</h2>
          <div className="mt-1 flex flex-wrap gap-2 text-xs text-zinc-600">
            <span className="rounded-full bg-zinc-100 px-2 py-1">Size: {variant}</span>
            <span className="rounded-full bg-zinc-100 px-2 py-1">
              Gift Wrap: {giftWrap ? "Yes" : "No"}
            </span>
          </div>
          <p className="mt-2 text-sm font-medium">EGP {line.price.toFixed(2)}</p>
          <p className="text-sm text-zinc-600">Line total: EGP {lineTotal.toFixed(2)}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="secondary" onClick={() => onDecrement(line.id)}>
          -
        </Button>
        <span className="min-w-8 text-center text-sm">{line.quantity}</span>
        <Button variant="secondary" onClick={() => onIncrement(line.id)}>
          +
        </Button>
        <Button variant="ghost" onClick={() => onRemove(line.id)}>
          Remove
        </Button>
      </div>
    </article>
  );
}
