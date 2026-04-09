import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Clock,
  Mail,
  MapPin,
  Package,
  Phone,
  Truck,
  User,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import { usePlaceOrder } from "../hooks/useOrders";
import { useListProducts } from "../hooks/useProducts";
import { Layout } from "../layout/Layout";
import { getDeliveryEstimate, getDeliveryLabel } from "../lib/delivery";
import { getSessionId } from "../lib/session";
import type { CheckoutFormData } from "../types";

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, itemCount, clearCart } = useCart();
  const { data: products = [] } = useListProducts();
  const placeOrder = usePlaceOrder();

  const [form, setForm] = useState<CheckoutFormData>({
    customerName: "",
    phone: "",
    email: "",
    deliveryLocation: "",
    specialInstructions: "",
  });

  const enriched = cartItems.map((ci) => ({
    ...ci,
    product: products.find((p) => p.id === ci.productId),
  }));

  const subtotal = enriched.reduce((sum, item) => {
    return (
      sum +
      (item.product ? Number(item.product.price) : 0) * Number(item.quantity)
    );
  }, 0);

  const deliveryEstimate = form.deliveryLocation.trim()
    ? getDeliveryLabel(form.deliveryLocation)
    : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.customerName ||
      !form.phone ||
      !form.email ||
      !form.deliveryLocation
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (itemCount === 0) {
      toast.error("Your cart is empty.");
      return;
    }
    try {
      const order = await placeOrder.mutateAsync({
        sessionId: getSessionId(),
        customerName: form.customerName,
        phone: form.phone,
        email: form.email,
        deliveryLocation: form.deliveryLocation,
        specialInstructions: form.specialInstructions || undefined,
      } as Parameters<typeof placeOrder.mutateAsync>[0]);
      await clearCart();
      navigate({
        to: "/order-confirmation/$id",
        params: { id: order.id.toString() },
      });
    } catch {
      toast.error("Failed to place order. Please try again.");
    }
  };

  if (itemCount === 0) {
    return (
      <Layout>
        <div
          className="container px-4 md:px-8 py-24 text-center"
          data-ocid="checkout-empty-state"
        >
          <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground/30" />
          <h1 className="font-display font-bold text-2xl text-foreground mb-4">
            Nothing to checkout
          </h1>
          <Button asChild variant="outline">
            <Link to="/shop">Continue Shopping</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-card border-b border-border py-6">
        <div className="container px-4 md:px-8 flex items-center gap-3">
          <Link
            to="/cart"
            className="text-muted-foreground hover:text-foreground transition-smooth"
            data-ocid="checkout-back-btn"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Checkout
          </h1>
        </div>
      </div>

      <section className="bg-background flex-1">
        <div className="container px-4 md:px-8 py-8">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Form */}
              <div className="lg:col-span-2 space-y-6">
                {/* Delivery info */}
                <div className="bg-card rounded-xl border border-border p-6">
                  <h2 className="font-display font-semibold text-lg text-foreground mb-5 flex items-center gap-2">
                    <Truck className="w-5 h-5 text-primary" />
                    Delivery Information
                  </h2>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label
                        htmlFor="customerName"
                        className="flex items-center gap-1.5"
                      >
                        <User className="w-3.5 h-3.5 text-muted-foreground" />
                        Full Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="customerName"
                        placeholder="Your full name"
                        value={form.customerName}
                        onChange={(e) =>
                          setForm({ ...form, customerName: e.target.value })
                        }
                        required
                        data-ocid="checkout-name-input"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="phone"
                        className="flex items-center gap-1.5"
                      >
                        <Phone className="w-3.5 h-3.5 text-muted-foreground" />
                        Phone Number <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        required
                        data-ocid="checkout-phone-input"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="flex items-center gap-1.5"
                      >
                        <Mail className="w-3.5 h-3.5 text-muted-foreground" />
                        Email Address{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        required
                        data-ocid="checkout-email-input"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="deliveryLocation"
                        className="flex items-center gap-1.5"
                      >
                        <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
                        Delivery Location{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="deliveryLocation"
                        placeholder="e.g. Bandra, Mumbai, Maharashtra"
                        value={form.deliveryLocation}
                        onChange={(e) =>
                          setForm({ ...form, deliveryLocation: e.target.value })
                        }
                        required
                        data-ocid="checkout-location-input"
                      />
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <MapPin className="w-3 h-3 shrink-0" />
                        We currently deliver within India only
                      </p>
                      {deliveryEstimate && (
                        <div
                          className="flex items-center gap-2 p-3 bg-primary/8 rounded-lg border border-primary/20 mt-2"
                          data-ocid="checkout-delivery-estimate"
                        >
                          <Clock className="w-4 h-4 text-primary shrink-0" />
                          <p className="text-sm text-primary font-medium">
                            Estimated delivery:{" "}
                            <strong>{deliveryEstimate}</strong>
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="specialInstructions">
                        Special Instructions (optional)
                      </Label>
                      <Textarea
                        id="specialInstructions"
                        placeholder="Any special delivery instructions..."
                        value={form.specialInstructions}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            specialInstructions: e.target.value,
                          })
                        }
                        rows={3}
                        data-ocid="checkout-instructions-input"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment */}
                <div className="bg-card rounded-xl border border-border p-6">
                  <h2 className="font-display font-semibold text-lg text-foreground mb-3 flex items-center gap-2">
                    <Package className="w-5 h-5 text-primary" />
                    Payment Method
                  </h2>
                  <div className="flex items-center gap-3 p-4 bg-muted/40 rounded-lg border-2 border-primary/30">
                    <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center">
                      <Package className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">
                        Cash on Delivery
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Pay when your order arrives
                      </p>
                    </div>
                    <Badge className="ml-auto bg-primary/15 text-primary border-primary/30 text-xs">
                      Selected
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div
                  className="bg-card rounded-xl border border-border p-6 sticky top-24"
                  data-ocid="checkout-summary"
                >
                  <h2 className="font-display font-bold text-lg text-foreground mb-4">
                    Order Summary
                  </h2>
                  <div className="space-y-3 mb-4">
                    {enriched.map((item) => (
                      <div
                        key={item.productId.toString()}
                        className="flex items-center gap-2 text-sm"
                      >
                        <div
                          className="w-8 h-8 rounded-lg shrink-0"
                          style={{
                            backgroundColor: item.product
                              ? `${item.product.colorHex}33`
                              : undefined,
                          }}
                        />
                        <span className="flex-1 min-w-0 text-foreground truncate">
                          {item.product?.name}
                        </span>
                        <span className="text-muted-foreground shrink-0">
                          ×{Number(item.quantity)}
                        </span>
                        <span className="text-foreground font-medium shrink-0 w-14 text-right">
                          ₹
                          {(
                            (item.product ? Number(item.product.price) : 0) *
                            Number(item.quantity)
                          ).toFixed(0)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <Separator className="my-4" />
                  <div className="flex justify-between font-display font-bold text-foreground text-lg mb-6">
                    <span>Total</span>
                    <span>₹{subtotal.toFixed(0)}</span>
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold"
                    disabled={placeOrder.isPending}
                    data-ocid="checkout-place-order-btn"
                  >
                    {placeOrder.isPending ? "Placing Order..." : "Place Order"}
                  </Button>
                  <p className="text-xs text-muted-foreground text-center mt-3">
                    Cash on delivery — pay when it arrives
                  </p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>
    </Layout>
  );
}
