import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useCart } from "../context/CartContext";
import { useListProducts } from "../hooks/useProducts";
import { Layout } from "../layout/Layout";

export default function Cart() {
  const { cartItems, itemCount, updateItem, removeItem, isLoading } = useCart();
  const { data: products = [], isLoading: productsLoading } = useListProducts();

  const enrichedItems = cartItems.map((ci) => {
    const product = products.find((p) => p.id === ci.productId);
    return { ...ci, product };
  });

  const subtotal = enrichedItems.reduce((sum, item) => {
    const price = item.product ? Number(item.product.price) : 0;
    return sum + price * Number(item.quantity);
  }, 0);

  const loading = isLoading || productsLoading;

  return (
    <Layout>
      <div className="bg-card border-b border-border py-8">
        <div className="container px-4 md:px-8">
          <h1 className="font-display font-bold text-3xl text-foreground">
            Your Bag{" "}
            {itemCount > 0 && (
              <span className="text-muted-foreground text-xl font-normal">
                ({itemCount} items)
              </span>
            )}
          </h1>
        </div>
      </div>

      <section className="bg-background flex-1">
        <div className="container px-4 md:px-8 py-8">
          {loading ? (
            <div className="space-y-4">
              {["s0", "s1", "s2"].map((k) => (
                <Skeleton key={k} className="h-24 w-full rounded-xl" />
              ))}
            </div>
          ) : itemCount === 0 ? (
            <div className="text-center py-24" data-ocid="cart-empty-state">
              <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-muted-foreground/30" />
              <h2 className="font-display font-bold text-xl text-foreground mb-2">
                Your bag is empty
              </h2>
              <p className="text-muted-foreground mb-6">
                Add some nail polishes to get started!
              </p>
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground"
              >
                <Link to="/shop">Shop Now</Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div
                className="lg:col-span-2 space-y-4"
                data-ocid="cart-items-list"
              >
                {enrichedItems.map((item, i) => (
                  <motion.div
                    key={item.productId.toString()}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.06 }}
                    className="flex items-center gap-4 bg-card rounded-xl border border-border p-4"
                    data-ocid={`cart-item-${item.productId}`}
                  >
                    <div
                      className="w-16 h-16 rounded-xl shrink-0 border border-border"
                      style={{
                        backgroundColor: item.product
                          ? `${item.product.colorHex}22`
                          : undefined,
                      }}
                    >
                      {item.product && (
                        <div className="w-full h-full flex items-center justify-center">
                          <div
                            className="w-8 h-8 rounded-full"
                            style={{ backgroundColor: item.product.colorHex }}
                          />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-semibold text-sm text-foreground truncate">
                        {item.product?.name ?? "Loading..."}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        ₹
                        {(item.product
                          ? Number(item.product.price)
                          : 0
                        ).toFixed(0)}{" "}
                        each
                      </p>
                    </div>
                    <div className="flex items-center border border-input rounded-lg overflow-hidden shrink-0">
                      <button
                        type="button"
                        className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
                        onClick={() =>
                          Number(item.quantity) > 1
                            ? updateItem(
                                item.productId,
                                BigInt(Number(item.quantity) - 1),
                              )
                            : removeItem(item.productId)
                        }
                        aria-label="Decrease"
                        data-ocid={`cart-item-decrease-${item.productId}`}
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-medium text-foreground">
                        {Number(item.quantity)}
                      </span>
                      <button
                        type="button"
                        className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
                        onClick={() =>
                          updateItem(
                            item.productId,
                            BigInt(Number(item.quantity) + 1),
                          )
                        }
                        aria-label="Increase"
                        data-ocid={`cart-item-increase-${item.productId}`}
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-sm font-semibold text-foreground w-16 text-right shrink-0">
                      ₹
                      {(
                        (item.product ? Number(item.product.price) : 0) *
                        Number(item.quantity)
                      ).toFixed(0)}
                    </p>
                    <button
                      type="button"
                      className="p-1.5 text-muted-foreground hover:text-destructive transition-smooth"
                      onClick={() => removeItem(item.productId)}
                      aria-label="Remove item"
                      data-ocid={`cart-item-remove-${item.productId}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div
                  className="bg-card rounded-xl border border-border p-6 sticky top-24"
                  data-ocid="cart-summary"
                >
                  <h2 className="font-display font-bold text-lg text-foreground mb-4">
                    Order Summary
                  </h2>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Subtotal ({itemCount} items)</span>
                      <span>₹{subtotal.toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Delivery</span>
                      <span className="text-accent font-medium">
                        Calculated at checkout
                      </span>
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Payment</span>
                      <span>Cash on Delivery</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mb-4 flex items-center gap-1">
                    <span>🇮🇳</span> Delivery within India only
                  </p>
                  <Separator className="my-4" />
                  <div className="flex justify-between font-display font-bold text-foreground mb-6">
                    <span>Total</span>
                    <span>₹{subtotal.toFixed(0)}</span>
                  </div>
                  <Button
                    asChild
                    size="lg"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold"
                    data-ocid="cart-checkout-btn"
                  >
                    <Link to="/checkout">
                      Proceed to Checkout
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
