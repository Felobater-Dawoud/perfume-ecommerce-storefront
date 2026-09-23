import type { Product } from "@/features/products/types/product.types";
import { formatPrice } from "@/features/products/utils/product.utils";

type ProductDetailsProps = {
  product: Product;
};

/** US-04: product information. */
export function ProductDetails({ product }: ProductDetailsProps) {
  const selectedSize =
    product.options.find((option) => option.id === "size")?.values[0] ??
    product.volume ??
    "50ml";
  const availability = product.available ?? true;

  return (
    <div>
      <p className="text-sm uppercase tracking-wide text-zinc-500">
        {product.category}
      </p>
      <h1 className="mt-1 text-3xl font-semibold">{product.name}</h1>
      <p className="mt-2 text-xl">{formatPrice(product.price)}</p>

      <div className="mt-4 flex flex-wrap gap-3 text-sm text-zinc-700">
        <span className="rounded-full border border-zinc-200 bg-white px-2.5 py-1.5">
          Size: {selectedSize}
        </span>
        <span
          className={
            availability
              ? "rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-emerald-700"
              : "rounded-full border border-red-200 bg-red-50 px-2.5 py-1.5 text-red-700"
          }
        >
          {availability ? "Available" : "Out of stock"}
        </span>
      </div>

      <p className="mt-4 text-zinc-700">{product.description}</p>
      <div className="mt-5 rounded-lg border border-zinc-200 bg-zinc-50 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">
          Fragrance Notes
        </p>
        <p className="mt-2 text-sm text-zinc-700">{product.notes}</p>
      </div>
    </div>
  );
}
