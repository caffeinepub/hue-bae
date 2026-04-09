import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Order, OrderId, OrderStatus, PlaceOrderRequest } from "../types";

export function usePlaceOrder() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: PlaceOrderRequest): Promise<Order> => {
      if (!actor) throw new Error("Actor not available");
      return actor.placeOrder(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["cart"] });
    },
  });
}

export function useGetOrder(id: OrderId | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Order | null>({
    queryKey: ["order", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getOrder(id);
    },
    enabled: !!actor && !isFetching && id !== null,
    staleTime: 1000 * 30,
  });
}

export function useAdminListOrders(
  token: string,
  status: OrderStatus | null,
  orderNumber: string | null,
  customerName: string | null,
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Order[]>({
    queryKey: ["admin", "orders", token, status, orderNumber, customerName],
    queryFn: async () => {
      if (!actor || !token) return [];
      return actor.adminListOrders(token, status, orderNumber, customerName);
    },
    enabled: !!actor && !isFetching && !!token,
    staleTime: 1000 * 30,
    refetchInterval: 1000 * 60,
  });
}

export function useAdminUpdateOrderStatus() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      token,
      id,
      newStatus,
    }: {
      token: string;
      id: OrderId;
      newStatus: OrderStatus;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.adminUpdateOrderStatus(token, id, newStatus);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "orders"] }),
  });
}

export function useAdminLogin() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async ({
      username,
      password,
    }: { username: string; password: string }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.adminLogin(username, password);
    },
  });
}
