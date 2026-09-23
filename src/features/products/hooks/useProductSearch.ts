"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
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

export function useProductSearch(search = "") {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const query = useMemo(
    () => parseProductListQuery(buildSearchParamsRecord(searchParams)),
    [searchParams],
  );

  const nextSearch = query.search ?? search;

  const setSearch = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const trimmed = value.trim();

    params.delete("search");
    params.delete("page");

    if (trimmed) {
      params.set("search", trimmed);
    }

    const url = params.toString();
    router.replace(url ? `${pathname}?${url}` : pathname, { scroll: false });
  };

  return {
    search: nextSearch,
    setSearch,
  };
}
