"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { ProductListQuery, ProductSort } from "@/features/products/types/product.types";
import { parseProductListQuery } from "@/features/products/utils/product.utils";

function buildSearchParamsRecord(
  searchParams: URLSearchParams,
): Record<string, string | string[] | undefined> {
  const entries: Record<string, string | string[] | undefined> = {};

  searchParams.forEach((value, key) => {
    const existing = entries[key];
    if (existing === undefined) {
      entries[key] = value;
      return;
    }
    entries[key] = Array.isArray(existing) ? [...existing, value] : [existing, value];
  });

  return entries;
}

export function useProductFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const query = useMemo(
    () => parseProductListQuery(buildSearchParamsRecord(searchParams)),
    [searchParams],
  );

  const updateQuery = (updates: Partial<ProductListQuery>) => {
    const params = new URLSearchParams(searchParams.toString());

    [
      "search",
      "category",
      "occasion",
      "occasions",
      "scentFamily",
      "scentFamilies",
      "minPrice",
      "maxPrice",
      "sort",
      "page",
      "pageSize",
    ].forEach((key) => params.delete(key));

    Object.entries(updates).forEach(([key, value]) => {
      if (value === undefined || value === null || value === "") {
        return;
      }

      if (Array.isArray(value)) {
        value.forEach((entry) => {
          if (entry) {
            params.append(key, entry);
          }
        });
        return;
      }

      params.set(key, String(value));
    });

    const url = params.toString();
    router.replace(url ? `${pathname}?${url}` : pathname, { scroll: false });
  };

  const setCategory = (value: string | undefined) => {
    updateQuery({ category: value || undefined });
  };

  const toggleMultiValue = (key: "occasions" | "scentFamilies", value: string) => {
    const current = query[key] ?? [];
    const nextValues = current.includes(value)
      ? current.filter((currentValue) => currentValue !== value)
      : [...current, value];

    updateQuery({
      [key]: nextValues.length > 0 ? nextValues : undefined,
    });
  };

  const setPriceRange = (minPrice?: number, maxPrice?: number) => {
    updateQuery({
      minPrice: typeof minPrice === "number" && Number.isFinite(minPrice) ? minPrice : undefined,
      maxPrice: typeof maxPrice === "number" && Number.isFinite(maxPrice) ? maxPrice : undefined,
    });
  };

  const setSort = (sort: ProductSort | undefined) => {
    updateQuery({ sort: sort || undefined });
  };

  return {
    query,
    category: query.category,
    setCategory,
    toggleOccasion: (value: string) => toggleMultiValue("occasions", value),
    toggleScentFamily: (value: string) => toggleMultiValue("scentFamilies", value),
    setPriceRange,
    setSort,
  };
}
