import { mockProducts } from "@/features/products/services/products.mock-data";
import type { ProductsService } from "@/features/products/services/products.service";

/**
 * In-memory catalog used while no backend exists.
 * Search, filter, sort, and pagination are intentionally left for user stories.
 */
export const mockProductsService: ProductsService = {
  async list(query) {
    const normalizedSearch = query.search?.trim().toLowerCase() ?? "";
    const page = query.page ?? 1;
    const pageSize = query.pageSize ?? 8;

    const filtered = mockProducts.filter((product) => {
      const matchesSearch =
        !normalizedSearch ||
        product.name.toLowerCase().includes(normalizedSearch);

      const matchesCategory =
        !query.category || product.category === query.category;

      const matchesScentFamily =
        !query.scentFamilies?.length ||
        query.scentFamilies.some((value) => value === product.scentFamily);

      const matchesOccasion =
        !query.occasions?.length ||
        query.occasions.some((value) => value === product.occasion);

      const matchesMinPrice =
        query.minPrice === undefined || product.price >= query.minPrice;

      const matchesMaxPrice =
        query.maxPrice === undefined || product.price <= query.maxPrice;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesScentFamily &&
        matchesOccasion &&
        matchesMinPrice &&
        matchesMaxPrice
      );
    });

    const sorted = [...filtered].sort((a, b) => {
      switch (query.sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "name-asc":
          return a.name.localeCompare(b.name);
        case "name-desc":
          return b.name.localeCompare(a.name);
        default:
          return b.price - a.price;
      }
    });

    const total = sorted.length;
    const items = sorted.slice((page - 1) * pageSize, page * pageSize);

    return {
      items,
      total,
      page,
      pageSize,
    };
  },

  async getById(id) {
    return mockProducts.find((product) => product.id === id) ?? null;
  },
};
