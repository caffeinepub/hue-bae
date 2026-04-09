import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import { getSessionId } from "../lib/session";
import type { Cart } from "../types";

export function useGetCart() {
  const { actor, isFetching } = useActor(createActor);
  const sessionId = getSessionId();
  return useQuery<Cart>({
    queryKey: ["cart", sessionId],
    queryFn: async () => {
      if (!actor) return { sessionId, items: [] };
      return actor.getCart(sessionId);
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
  });
}

export function useAddToCart() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  const sessionId = getSessionId();
  return useMutation({
    mutationFn: async ({
      productId,
      quantity,
    }: { productId: bigint; quantity: bigint }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addToCart(sessionId, productId, quantity);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cart"] }),
  });
}

export function useUpdateCartItem() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  const sessionId = getSessionId();
  return useMutation({
    mutationFn: async ({
      productId,
      quantity,
    }: { productId: bigint; quantity: bigint }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateCartItem(sessionId, productId, quantity);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cart"] }),
  });
}

export function useRemoveFromCart() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  const sessionId = getSessionId();
  return useMutation({
    mutationFn: async ({ productId }: { productId: bigint }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.removeFromCart(sessionId, productId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cart"] }),
  });
}

export function useClearCart() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  const sessionId = getSessionId();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.clearCart(sessionId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cart"] }),
  });
}
