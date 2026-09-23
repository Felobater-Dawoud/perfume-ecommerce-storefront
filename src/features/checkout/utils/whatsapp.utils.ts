import { env } from "@/config/env";
import type { CartLine } from "@/features/cart/types/cart.types";
import type {
  CheckoutCustomerInfo,
  CheckoutLineItem,
} from "@/features/checkout/types/checkout.types";

export function normalizeWhatsAppPhone(phone: string): string {
  const sanitized = phone.replace(/[^\d+]/g, "").trim();

  if (!sanitized) {
    return env.whatsappPhone;
  }

  if (sanitized.startsWith("00")) {
    return `+${sanitized.slice(2)}`;
  }

  if (!sanitized.startsWith("+")) {
    return `+${sanitized}`;
  }

  return sanitized;
}

export function toCheckoutLineItems(lines: CartLine[]): CheckoutLineItem[] {
  return lines.map((line) => ({
    productName: line.name,
    size: line.selectedSize ?? line.selectedOptions.size ?? "Default",
    quantity: line.quantity,
    price: line.price,
    giftWrap: line.giftWrap ?? (line.selectedOptions.giftWrap === "Yes"),
  }));
}

export function formatCheckoutMessage(
  customer: CheckoutCustomerInfo,
  items: CheckoutLineItem[],
  total: number,
): string {
  const note = customer.note?.trim() || "None";

  const itemLines = items
    .map(
      (item) =>
        `- ${item.productName} (${item.size}) x ${item.quantity} - ${(
          item.price * item.quantity
        ).toFixed(2)} EGP\n  (Gift Wrap: ${item.giftWrap ? "Yes" : "No"})`,
    )
    .join("\n");

  return [
    "*New Perfume Order*",
    "----------------------------",
    `*Customer:* ${customer.fullName}`,
    `*Phone:* ${customer.phone}`,
    `*Address:* ${customer.address}`,
    `*Note:* ${note}`,
    "",
    "*Items:*",
    itemLines,
    "",
    "----------------------------",
    `*Total:* ${total.toFixed(2)} EGP`,
  ].join("\n");
}

export function buildWhatsAppCheckoutLink({
  merchantPhone = env.whatsappPhone,
  customer,
  items,
  total,
}: {
  merchantPhone?: string;
  customer: CheckoutCustomerInfo;
  items: CheckoutLineItem[];
  total: number;
}): string {
  const message = formatCheckoutMessage(customer, items, total);
  const normalizedPhone = normalizeWhatsAppPhone(merchantPhone);
  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;
}
