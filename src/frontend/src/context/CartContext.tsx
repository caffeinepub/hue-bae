import { createContext, useContext, useMemo } from "react";
import type { ReactNode } from "react";
import {
  useAddToCart,
  useClearCart,
  useGetCart,
  useRemoveFromCart,
  useUpdateCartItem,
} from "../hooks/useCart";
import type { CartContextState } from "../types";

const CartContext = createContext<CartContextState | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const { data: cart, isLoading, refetch } = useGetCart();
  const addToCartMutation = useAddToCart();
  const updateCartMutation = useUpdateCartItem();
  const removeFromCartMutation = useRemoveFromCart();
  const clearCartMutation = useClearCart();

  const cartItems = cart?.items ?? [];
  const itemCount = cartItems.reduce((sum, i) => sum + Number(i.quantity), 0);

  const value = useMemo<CartContextState>(
    () => ({
      sessionId: cart?.sessionId ?? "",
      itemCount,
      cartItems,
      isLoading,
      addItem: async (productId, quantity) => {
        await addToCartMutation.mutateAsync({ productId, quantity });
      },
      updateItem: async (productId, quantity) => {
        await updateCartMutation.mutateAsync({ productId, quantity });
      },
      removeItem: async (productId) => {
        await removeFromCartMutation.mutateAsync({ productId });
      },
      clearCart: async () => {
        await clearCartMutation.mutateAsync();
      },
      refetch,
    }),
    [
      cart,
      itemCount,
      cartItems,
      isLoading,
      addToCartMutation,
      updateCartMutation,
      removeFromCartMutation,
      clearCartMutation,
      refetch,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextState {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
