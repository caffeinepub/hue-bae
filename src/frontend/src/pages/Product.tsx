import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import { useGetProduct } from "../hooks/useProducts";
import { Layout } from "../layout/Layout";

const DELIVERY_LOCATIONS = [
  "Karachi, Lahore, Islamabad, Rawalpindi — 1–2 days",
  "Faisalabad, Multan, Hyderabad, Peshawar — 2–3 days",
  "All other locations — 3–5 days",
];

export default function Product() {
  const { id } = useParams({ from: "/product/$id" });
  const productId = BigInt(id);
  const { data: product, isLoading } = useGetProduct(productId);
  const { addItem } = useCart();

  const [quantity, setQuantity] = useState(1);

  function decrementQty() {
    setQuantity((q) => Math.max(1, q - 1));
  }

  function incrementQty() {
    setQuantity((q) => Math.min(10, q + 1));
  }

  async function handleAddToCart() {
    if (!product) return;
    try {
      await addItem(product.id, BigInt(quantity));
      toast.success(`${product.name} × ${quantity} added to bag!`);
    } catch {
      toast.error("Could not add to cart. Please try again.");
    }
  }

  if (isLoading) {
    return (
      <Layout>
        <div className="container px-4 md:px-8 py-10 grid md:grid-cols-2 gap-10">
          <Skeleton className="h-96 w-full rounded-2xl" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div
          className="container px-4 md:px-8 py-20 text-center space-y-4"
          data-ocid="product-not-found"
        >
          <div className="text-5xl">🔍</div>
          <h2 className="font-display font-bold text-2xl text-foreground">
            Product not found
          </h2>
          <p className="text-muted-foreground">
            This shade may have sold out or moved.
          </p>
          <Button asChild variant="outline">
            <Link to="/shop">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Shop
            </Link>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="bg-muted/30 border-b border-border">
        <div className="container px-4 md:px-8 py-3 flex items-center gap-2 text-xs text-muted-foreground">
          <Link
            to="/"
            className="hover:text-foreground transition-colors duration-200"
          >
            Home
          </Link>
          <span>/</span>
          <Link
            to="/shop"
            className="hover:text-foreground transition-colors duration-200"
          >
            Shop
          </Link>
          <span>/</span>
          <span className="text-foreground line-clamp-1">{product.name}</span>
        </div>
      </div>

      {/* Product detail */}
      <section className="bg-background">
        <div className="container px-4 md:px-8 py-10 grid md:grid-cols-2 gap-10 lg:gap-16">
          {/* Left — visual */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <Card
              className="relative overflow-hidden rounded-2xl border border-border flex items-center justify-center"
              style={{
                backgroundColor: `${product.colorHex}18`,
                minHeight: "400px",
              }}
              data-ocid="product-image"
            >
              {/* Decorative blobs */}
              <div
                className="absolute top-0 left-0 w-32 h-32 rounded-full blur-3xl opacity-40"
                style={{ backgroundColor: product.colorHex }}
              />
              <div
                className="absolute bottom-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-25"
                style={{ backgroundColor: product.colorHex }}
              />

              {/* Large nail polish bottle */}
              <div className="relative z-10 flex flex-col items-center gap-0 py-8">
                <div className="w-7 h-12 bg-foreground/90 rounded-t-md" />
                <div className="w-5 h-3 bg-foreground/80" />
                <div
                  className="w-16 h-36 rounded-b-2xl shadow-2xl relative overflow-hidden"
                  style={{ backgroundColor: product.colorHex }}
                >
                  <div className="absolute inset-0 bg-white/15 w-2/5 rounded-full blur-sm ml-2" />
                  <div className="absolute bottom-2 left-2 right-2 h-px bg-white/20" />
                </div>
              </div>

              {/* Color swatch badge */}
              <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-card/80 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-sm border border-border">
                <div
                  className="w-4 h-4 rounded-full border border-border shadow-sm"
                  style={{ backgroundColor: product.colorHex }}
                />
                <span className="text-xs font-mono text-muted-foreground">
                  {product.colorHex}
                </span>
              </div>
            </Card>

            {/* Back link */}
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 mt-4"
              data-ocid="product-back-to-shop"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Shop
            </Link>
          </motion.div>

          {/* Right — info */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: "easeOut", delay: 0.1 }}
          >
            <div className="space-y-2">
              {product.inStock ? (
                <Badge className="bg-primary/10 text-primary border-0 text-xs">
                  <CheckCircle className="w-3 h-3 mr-1" /> In Stock
                </Badge>
              ) : (
                <Badge variant="secondary" className="text-xs">
                  Out of Stock
                </Badge>
              )}
              <h1 className="font-display font-bold text-3xl md:text-4xl text-foreground leading-tight">
                {product.name}
              </h1>
              <p className="text-muted-foreground text-base">
                {product.shortDescription}
              </p>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="font-display font-bold text-4xl text-primary">
                ₹{Number(product.price)}
              </span>
              <span className="text-muted-foreground text-sm">
                Cash on delivery
              </span>
            </div>

            <Separator className="bg-border" />

            <p className="text-foreground/80 text-sm leading-relaxed">
              {product.fullDescription}
            </p>

            <Separator className="bg-border" />

            {/* Quantity selector */}
            <div className="space-y-2">
              <Label
                htmlFor="qty-display"
                className="text-sm font-body font-semibold text-foreground"
              >
                Quantity
              </Label>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={decrementQty}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  className="border-border"
                  data-ocid="product-qty-decrement"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span
                  id="qty-display"
                  className="w-10 text-center font-display font-semibold text-foreground text-lg"
                  data-ocid="product-qty-display"
                >
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={incrementQty}
                  disabled={quantity >= 10}
                  aria-label="Increase quantity"
                  className="border-border"
                  data-ocid="product-qty-increment"
                >
                  <Plus className="w-4 h-4" />
                </Button>
                <span className="text-xs text-muted-foreground">
                  Max 10 per order
                </span>
              </div>
            </div>

            {/* Add to cart + view cart */}
            <div className="flex gap-3 flex-wrap">
              <Button
                size="lg"
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold rounded-xl transition-smooth"
                disabled={!product.inStock}
                onClick={handleAddToCart}
                data-ocid="product-add-to-cart"
              >
                <ShoppingBag className="w-5 h-5 mr-2" />
                {product.inStock ? "Add to Bag" : "Out of Stock"}
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-xl"
                data-ocid="product-view-cart"
              >
                <Link to="/cart">View Cart</Link>
              </Button>
            </div>

            {/* Delivery info */}
            <Card className="bg-muted/30 border-border p-4 space-y-3 rounded-xl">
              <div className="flex items-center gap-2 text-sm font-body font-semibold text-foreground">
                <Truck className="w-4 h-4 text-primary" />
                Delivery Estimates
              </div>
              <ul className="space-y-1.5">
                {DELIVERY_LOCATIONS.map((loc) => (
                  <li
                    key={loc}
                    className="text-xs text-muted-foreground flex items-center gap-2"
                  >
                    <div className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                    {loc}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground">
                Cash on delivery · No prepayment required
              </p>
            </Card>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
