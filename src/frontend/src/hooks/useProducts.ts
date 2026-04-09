import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Product } from "../types";

export function useListProducts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listProducts();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 5,
  });
}

export function useGetProduct(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Product | null>({
    queryKey: ["product", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getProduct(id);
    },
    enabled: !!actor && !isFetching && id !== null,
    staleTime: 1000 * 60 * 5,
  });
}

export function useSearchProducts(keyword: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Product[]>({
    queryKey: ["products", "search", keyword],
    queryFn: async () => {
      if (!actor || !keyword.trim()) return [];
      return actor.searchProducts(keyword.trim());
    },
    enabled: !!actor && !isFetching && keyword.trim().length > 0,
    staleTime: 1000 * 60 * 2,
  });
}

export function useFilterProducts(
  colorHex: string | null,
  minPrice: bigint | null,
  maxPrice: bigint | null,
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Product[]>({
    queryKey: [
      "products",
      "filter",
      colorHex,
      minPrice?.toString(),
      maxPrice?.toString(),
    ],
    queryFn: async () => {
      if (!actor) return [];
      return actor.filterProducts(colorHex, minPrice, maxPrice);
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 2,
  });
}
