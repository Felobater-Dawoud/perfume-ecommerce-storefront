"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useCart } from "@/features/cart/hooks/useCart";
import type { CheckoutCustomerInfo } from "@/features/checkout/types/checkout.types";
import {
  buildWhatsAppCheckoutLink,
  toCheckoutLineItems,
} from "@/features/checkout/utils/whatsapp.utils";

const emptyForm: CheckoutCustomerInfo = {
  fullName: "",
  phone: "",
  address: "",
  note: "",
};

export function CheckoutForm() {
  const { lines, total, clearCart } = useCart();
  const [form, setForm] = useState<CheckoutCustomerInfo>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutCustomerInfo, string>>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const summaryItems = useMemo(() => toCheckoutLineItems(lines), [lines]);

  const validate = () => {
    const nextErrors: Partial<Record<keyof CheckoutCustomerInfo, string>> = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }
    if (!form.phone.trim()) {
      nextErrors.phone = "Phone number is required.";
    }
    if (!form.address.trim()) {
      nextErrors.address = "Delivery address is required.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate() || lines.length === 0) {
      return;
    }

    const orderLink = buildWhatsAppCheckoutLink({
      customer: {
        ...form,
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        note: form.note?.trim(),
      },
      items: summaryItems,
      total,
    });

    window.open(orderLink, "_blank", "noopener,noreferrer");
    clearCart();
    setIsSubmitted(true);
    setForm(emptyForm);
    setErrors({});
  };

  if (isSubmitted) {
    return (
      <div className="mx-auto max-w-2xl rounded-lg border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
        <h2 className="text-xl font-semibold">Order Sent via WhatsApp</h2>
        <p className="mt-2 text-sm">
          Your order is ready to be confirmed by the merchant. You can continue shopping or place another order.
        </p>
      </div>
    );
  }

  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
      <div className="rounded-lg border border-zinc-200 bg-white p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
          Guest checkout
        </p>
        <h1 className="mt-2 text-3xl font-semibold">Checkout</h1>
        <p className="mt-2 text-sm text-zinc-600">
          No account required. Complete your order as a guest and send it directly via WhatsApp.
        </p>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-900">Full Name</label>
            <Input
              value={form.fullName}
              onChange={(event) =>
                setForm((current) => ({ ...current, fullName: event.target.value }))
              }
              aria-invalid={Boolean(errors.fullName)}
              placeholder="Your full name"
            />
            {errors.fullName ? <p className="mt-1 text-xs text-red-600">{errors.fullName}</p> : null}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-900">Phone Number</label>
            <Input
              value={form.phone}
              onChange={(event) =>
                setForm((current) => ({ ...current, phone: event.target.value }))
              }
              aria-invalid={Boolean(errors.phone)}
              placeholder="+201234567890"
            />
            {errors.phone ? <p className="mt-1 text-xs text-red-600">{errors.phone}</p> : null}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-900">Delivery Address</label>
            <Input
              value={form.address}
              onChange={(event) =>
                setForm((current) => ({ ...current, address: event.target.value }))
              }
              aria-invalid={Boolean(errors.address)}
              placeholder="City / Area / Street / Building"
            />
            {errors.address ? <p className="mt-1 text-xs text-red-600">{errors.address}</p> : null}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-900">Order / Gift Note (Optional)</label>
            <textarea
              value={form.note ?? ""}
              onChange={(event) =>
                setForm((current) => ({ ...current, note: event.target.value }))
              }
              rows={4}
              className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
              placeholder="Add a note for the merchant or gift message"
            />
          </div>

          <Button type="submit" className="w-full" disabled={lines.length === 0}>
            Send Order via WhatsApp
          </Button>
        </form>
      </div>

      <aside className="rounded-lg border border-zinc-200 bg-zinc-50 p-6">
        <h2 className="text-lg font-semibold">Order Summary</h2>
        <div className="mt-4 space-y-4">
          {lines.length === 0 ? (
            <p className="text-sm text-zinc-600">Your cart is empty.</p>
          ) : (
            summaryItems.map((item, index) => (
              <div key={`${item.productName}-${item.size}-${index}`} className="rounded-md border border-zinc-200 bg-white p-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{item.productName}</p>
                  <p className="text-sm font-medium">EGP {(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <p className="mt-1 text-sm text-zinc-600">Size: {item.size}</p>
                <p className="text-sm text-zinc-600">Qty: {item.quantity}</p>
                <p className="text-sm text-zinc-600">Gift Wrap: {item.giftWrap ? "Yes" : "No"}</p>
              </div>
            ))
          )}

          <div className="space-y-2 border-t border-zinc-200 pt-4 text-sm text-zinc-700">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>EGP {total.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between font-semibold text-zinc-900">
              <span>Total</span>
              <span>EGP {total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </aside>
    </section>
  );
}
