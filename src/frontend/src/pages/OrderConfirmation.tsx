import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Package,
  Phone,
  ShoppingBag,
} from "lucide-react";
import { motion } from "motion/react";
import { OrderStatus } from "../backend.d";
import { useGetOrder } from "../hooks/useOrders";
import { Layout } from "../layout/Layout";
import type { Order } from "../types";

const STATUS_CONFIG: Record<OrderStatus, { label: string; color: string }> = {
  [OrderStatus.pending]: {
    label: "Order Received",
    color: "bg-accent/15 text-accent-foreground border-accent/30",
  },
  [OrderStatus.ready]: {
    label: "Ready for Delivery",
    color: "bg-secondary/15 text-secondary border-secondary/30",
  },
  [OrderStatus.delivered]: {
    label: "Delivered",
    color: "bg-primary/15 text-primary border-primary/30",
  },
};

export default function OrderConfirmation() {
  const { id } = useParams({ from: "/order-confirmation/$id" });
  const orderId = BigInt(id);
  const { data: order, isLoading } = useGetOrder(orderId);

  if (isLoading) {
    return (
      <Layout>
        <div className="container px-4 md:px-8 py-16 max-w-2xl mx-auto space-y-4">
          <Skeleton className="h-16 w-16 rounded-full mx-auto" />
          <Skeleton className="h-8 w-64 mx-auto" />
          <Skeleton className="h-4 w-48 mx-auto" />
          <Skeleton className="h-48 w-full rounded-xl" />
        </div>
      </Layout>
    );
  }

  if (!order) {
    return (
      <Layout>
        <div
          className="container px-4 md:px-8 py-24 text-center"
          data-ocid="order-not-found"
        >
          <h1 className="font-display font-bold text-2xl text-foreground mb-4">
            Order not found
          </h1>
          <Button asChild variant="outline">
            <Link to="/">Back to Home</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const statusConfig = STATUS_CONFIG[order.status];

  return (
    <Layout>
      <section className="bg-background flex-1">
        <div className="container px-4 md:px-8 py-12 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <div className="w-20 h-20 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-10 h-10 text-primary" />
            </div>
            <h1 className="font-display font-bold text-3xl text-foreground mb-2">
              Order Confirmed!
            </h1>
            <p className="text-muted-foreground">
              Thank you, <strong>{order.customerName}</strong>! Your order has
              been placed.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="bg-card rounded-2xl border border-border overflow-hidden"
            data-ocid="order-confirmation-card"
          >
            {/* Order header */}
            <div className="p-6 bg-muted/30 border-b border-border flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className="text-xs text-muted-foreground mb-1">
                  Order Number
                </p>
                <p
                  className="font-mono font-bold text-foreground text-lg"
                  data-ocid="order-number"
                >
                  #{order.orderNumber}
                </p>
              </div>
              <Badge
                className={`${statusConfig.color} border text-sm px-3 py-1`}
                data-ocid="order-status"
              >
                {statusConfig.label}
              </Badge>
            </div>

            {/* Details */}
            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Delivery Location
                    </p>
                    <p className="text-sm font-medium text-foreground">
                      {order.deliveryLocation}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Estimated Delivery
                    </p>
                    <p
                      className="text-sm font-medium text-foreground"
                      data-ocid="order-delivery-estimate"
                    >
                      {order.deliveryEstimate}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Contact Phone
                    </p>
                    <p className="text-sm font-medium text-foreground">
                      {order.phone}
                    </p>
                  </div>
                </div>
                {(order as Order & { email?: string }).email && (
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">
                        Email Address
                      </p>
                      <p
                        className="text-sm font-medium text-foreground break-all"
                        data-ocid="order-email"
                      >
                        {(order as Order & { email?: string }).email}
                      </p>
                    </div>
                  </div>
                )}
                <div className="flex items-start gap-3">
                  <Package className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Payment Method
                    </p>
                    <p className="text-sm font-medium text-foreground">
                      Cash on Delivery
                    </p>
                  </div>
                </div>
              </div>

              {order.specialInstructions && (
                <div className="p-3 bg-muted/30 rounded-lg text-sm text-muted-foreground">
                  <strong className="text-foreground">Note:</strong>{" "}
                  {order.specialInstructions}
                </div>
              )}

              <Separator />

              {/* Items */}
              <div>
                <h3 className="font-display font-semibold text-sm text-foreground mb-3">
                  Items Ordered
                </h3>
                <div className="space-y-2">
                  {order.items.map((item, i) => (
                    // eslint-disable-next-line react/no-array-index-key
                    <div
                      key={`item-${i}-${item.productId}`}
                      className="flex items-center justify-between text-sm"
                    >
                      <div className="flex items-center gap-2">
                        <Package className="w-4 h-4 text-muted-foreground shrink-0" />
                        <span className="text-foreground">
                          {item.productName}
                        </span>
                        <span className="text-muted-foreground">
                          ×{Number(item.quantity)}
                        </span>
                      </div>
                      <span className="font-medium text-foreground">
                        ₹
                        {(Number(item.price) * Number(item.quantity)).toFixed(
                          0,
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div className="flex justify-between font-display font-bold text-foreground">
                <span>Total</span>
                <span>
                  ₹
                  {order.items
                    .reduce(
                      (s, i) => s + Number(i.price) * Number(i.quantity),
                      0,
                    )
                    .toFixed(0)}
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex gap-3 mt-8 justify-center"
          >
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-display"
              data-ocid="order-continue-shopping"
            >
              <Link to="/shop">
                <ShoppingBag className="w-4 h-4 mr-2" />
                Continue Shopping
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
