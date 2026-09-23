import Link from "next/link";
import { CartNavLink } from "@/features/cart";
import { checkoutPaths } from "@/features/checkout";
import { productPaths } from "@/features/products";

export function Header() {
  return (
    <header className="border-b border-[#ebe6de] bg-[#fffdfb] shadow-[0_1px_0_rgba(0,0,0,0.02)]">
      <div className="mx-auto flex h-16 w-full items-center justify-between px-4 sm:px-6 md:px-10 lg:px-20">
        <Link
          href={productPaths.list}
          className="font-[family-name:var(--font-instrument-serif)] text-2xl tracking-[0.04em] text-[#1a1a1a]"
        >
          Maison Étoile
        </Link>

        <nav className="flex items-center gap-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#1a1a1a] sm:gap-6">
          <Link href={productPaths.list} className="transition-colors hover:text-[#c5a880]">
            Shop
          </Link>
          <Link
            href={checkoutPaths.checkout}
            className="transition-colors hover:text-[#c5a880]"
          >
            Checkout
          </Link>
          <CartNavLink />
        </nav>
      </div>
    </header>
  );
}
