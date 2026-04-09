import { d as useActor, m as useQueryClient, n as useMutation, e as useQuery, f as createActor } from "./index-D1AkycUT.js";
function usePlaceOrder() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not available");
      return actor.placeOrder(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["cart"] });
    }
  });
}
function useGetOrder(id) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["order", id == null ? void 0 : id.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getOrder(id);
    },
    enabled: !!actor && !isFetching && id !== null,
    staleTime: 1e3 * 30
  });
}
function useAdminListOrders(token, status, orderNumber, customerName) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["admin", "orders", token, status, orderNumber, customerName],
    queryFn: async () => {
      if (!actor || !token) return [];
      return actor.adminListOrders(token, status, orderNumber, customerName);
    },
    enabled: !!actor && !isFetching && !!token,
    staleTime: 1e3 * 30,
    refetchInterval: 1e3 * 60
  });
}
function useAdminUpdateOrderStatus() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      token,
      id,
      newStatus
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.adminUpdateOrderStatus(token, id, newStatus);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "orders"] })
  });
}
function useAdminLogin() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async ({
      username,
      password
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.adminLogin(username, password);
    }
  });
}
export {
  useGetOrder as a,
  useAdminLogin as b,
  useAdminListOrders as c,
  useAdminUpdateOrderStatus as d,
  usePlaceOrder as u
};
