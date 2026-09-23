"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  AddToCartInput,
  CartLine,
} from "@/features/cart/types/cart.types";
import { getCartLineId } from "@/features/cart/utils/cart.utils";

type CartStore = {
  lines: CartLine[];
  addItem: (input: AddToCartInput) => void;
  removeItem: (lineId: string) => void;
  clearCart: () => void;
  updateQuantity: (lineId: string, delta: number) => void;
  increment: (lineId: string) => void;
  decrement: (lineId: string) => void;
};

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      lines: [],
      addItem: (input) =>
        set((state) => {
          const selectedOptions = { ...input.selectedOptions };
          if (input.selectedSize) {
            selectedOptions.size = input.selectedSize;
          }
          if (typeof input.giftWrap === "boolean") {
            selectedOptions.giftWrap = input.giftWrap ? "Yes" : "No";
          }

          const id = getCartLineId(input.productId, selectedOptions);
          const existing = state.lines.find((line) => line.id === id);

          if (existing) {
            return {
              lines: state.lines.map((line) =>
                line.id === id
                  ? { ...line, quantity: line.quantity + 1 }
                  : line,
              ),
            };
          }

          return {
            lines: [
              ...state.lines,
              {
                ...input,
                selectedOptions,
                selectedSize: input.selectedSize ?? selectedOptions.size,
                giftWrap: input.giftWrap ?? (selectedOptions.giftWrap === "Yes"),
                id,
                quantity: 1,
              },
            ],
          };
        }),
      removeItem: (lineId) =>
        set((state) => ({
          lines: state.lines.filter((line) => line.id !== lineId),
        })),
      clearCart: () => set({ lines: [] }),
      updateQuantity: (lineId, delta) =>
        set((state) => ({
          lines: state.lines.flatMap((line) => {
            if (line.id !== lineId) {
              return [line];
            }

            const nextQuantity = line.quantity + delta;
            if (nextQuantity <= 0) {
              return [];
            }

            return [{ ...line, quantity: nextQuantity }];
          }),
        })),
      increment: (lineId) =>
        set((state) => ({
          lines: state.lines.map((line) =>
            line.id === lineId ? { ...line, quantity: line.quantity + 1 } : line,
          ),
        })),
      decrement: (lineId) =>
        set((state) => ({
          lines: state.lines.flatMap((line) => {
            if (line.id !== lineId) {
              return [line];
            }
            if (line.quantity <= 1) {
              return [];
            }
            return [{ ...line, quantity: line.quantity - 1 }];
          }),
        })),
    }),
    {
      name: "perfume-cart",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
