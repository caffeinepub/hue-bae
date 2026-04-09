import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ShoppingBag, Sparkles, Star, Truck } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import { useListProducts } from "../hooks/useProducts";
import { Layout } from "../layout/Layout";
import type { Product } from "../types";

const SKELETON_IDS = ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"];

const FEATURES = [
  {
    icon: Sparkles,
    title: "Jewel Tone Shades",
    description: "Vibrant, long-lasting colors inspired by precious gems.",
  },
  {
    icon: Star,
    title: "Luxury Formula",
    description: "Chip-resistant, salon-quality finish from the first coat.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Order today and receive your glam in 1–5 business days.",
  },
];

function ProductCard({ product, index }: { product: Product; index: number }) {
  const { addItem } = useCart();

  async function handleAddToCart() {
    try {
      await addItem(product.id, 1n);
      toast.success(`${product.name} added to bag!`);
    } catch {
      toast.error("Could not add item. Please try again.");
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
    >
      <Card className="group overflow-hidden border border-border rounded-2xl hover:shadow-md transition-smooth">
        <Link to="/product/$id" params={{ id: product.id.toString() }}>
          <div
            className="relative h-52 flex items-center justify-center overflow-hidden cursor-pointer"
            style={{ backgroundColor: `${product.colorHex}22` }}
          >
            <div
              className="absolute top-4 right-4 w-7 h-7 rounded-full border-2 border-white shadow-md"
              style={{ backgroundColor: product.colorHex }}
            />
            {/* Nail polish bottle illustration */}
            <div className="flex flex-col items-center gap-0 select-none group-hover:scale-105 transition-smooth">
              <div className="w-4 h-7 bg-foreground/90 rounded-t-sm" />
              <div className="w-3 h-2 bg-foreground/80" />
              <div
                className="w-10 h-20 rounded-b-lg shadow-inner relative overflow-hidden"
                style={{ backgroundColor: product.colorHex }}
              >
                <div className="absolute inset-0 bg-white/10 w-1/3 rounded-full blur-sm ml-1" />
              </div>
            </div>
          </div>
        </Link>

        <CardContent className="p-4 space-y-3">
          <Link to="/product/$id" params={{ id: product.id.toString() }}>
            <h3 className="font-display font-semibold text-foreground text-sm leading-tight line-clamp-2 hover:text-primary transition-colors duration-200">
              {product.name}
            </h3>
            <p className="text-muted-foreground text-xs mt-1 line-clamp-2">
              {product.shortDescription}
            </p>
          </Link>
          <div className="flex items-center justify-between">
            <span className="font-display font-bold text-primary text-base">
              ₹{Number(product.price)}
            </span>
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              className="flex-1 text-xs"
              asChild
            >
              <Link to="/product/$id" params={{ id: product.id.toString() }}>
                View
              </Link>
            </Button>
            <Button
              size="sm"
              className="flex-1 text-xs bg-primary text-primary-foreground hover:bg-primary/90"
              disabled={!product.inStock}
              onClick={handleAddToCart}
              data-ocid="product-add-to-cart"
            >
              Add to Bag
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function ProductSkeleton() {
  return (
    <Card className="overflow-hidden rounded-2xl border border-border">
      <Skeleton className="h-52 w-full rounded-none" />
      <CardContent className="p-4 space-y-3">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-5 w-16" />
        <div className="flex gap-2">
          <Skeleton className="h-8 flex-1" />
          <Skeleton className="h-8 flex-1" />
        </div>
      </CardContent>
    </Card>
  );
}

export default function Home() {
  const { data: products, isLoading } = useListProducts();
  const featured = products?.slice(0, 6) ?? [];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-card border-b border-border">
        <div className="container px-4 md:px-8 py-12 md:py-0 grid md:grid-cols-2 gap-8 min-h-[480px] items-center">
          <motion.div
            className="space-y-6 py-8"
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-sm font-body text-muted-foreground tracking-wide uppercase">
                New Collection
              </span>
            </div>
            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground">
              Hue&amp;Bae: <span className="text-shine">Your Signature</span>{" "}
              Shine
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
              Unveiling the new Jewel Tones Collection. Deep purples, coral
              pinks, warm golds — colours as bold as you are.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold px-8 rounded-full transition-smooth"
                data-ocid="hero-shop-cta"
              >
                <Link to="/shop">
                  Shop the Collection <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-border font-display transition-smooth"
              >
                <Link to="/shop">Explore Shades</Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            className="relative hidden md:flex justify-center items-center h-full py-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          >
            <img
              src="/assets/generated/hero-nail-polish.dim_1200x600.jpg"
              alt="Hue&Bae Jewel Tone nail polish collection on marble surface"
              className="w-full max-w-lg h-80 object-cover rounded-2xl shadow-xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Features strip */}
      <section className="bg-muted/40 border-b border-border">
        <div className="container px-4 md:px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURES.map((feat, i) => (
            <motion.div
              key={feat.title}
              className="flex items-start gap-3"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <feat.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-sm text-foreground">
                  {feat.title}
                </h3>
                <p className="text-muted-foreground text-xs mt-0.5 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-background">
        <div className="container px-4 md:px-8 py-12">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display font-bold text-3xl text-foreground">
                Trending Now
              </h2>
              <p className="text-muted-foreground text-sm mt-1">
                Our most-loved jewel tone shades
              </p>
            </div>
            <Button
              asChild
              variant="ghost"
              className="text-primary font-display font-semibold"
              data-ocid="view-all-products"
            >
              <Link to="/shop">
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </div>

          {isLoading ? (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              data-ocid="products-loading"
            >
              {SKELETON_IDS.map((id) => (
                <ProductSkeleton key={id} />
              ))}
            </div>
          ) : featured.length === 0 ? (
            <div
              className="text-center py-16 space-y-3"
              data-ocid="products-empty"
            >
              <ShoppingBag className="w-10 h-10 text-muted-foreground mx-auto" />
              <p className="text-muted-foreground font-body">
                Products launching soon. Stay tuned!
              </p>
            </div>
          ) : (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              data-ocid="trending-product-grid"
            >
              {featured.map((product, i) => (
                <ProductCard
                  key={product.id.toString()}
                  product={product}
                  index={i}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-muted/30 border-t border-border">
        <div className="container px-4 md:px-8 py-16 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground">
              Find Your Perfect <span className="text-shine">Shade</span>
            </h2>
            <p className="text-muted-foreground text-base max-w-xl mx-auto">
              Explore our full collection of jewel-toned nail polishes. Filter
              by color, price, and more to discover the hue that speaks to you.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold rounded-full px-10 mt-4 transition-smooth"
              data-ocid="cta-shop-now"
            >
              <Link to="/shop">Shop Now</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
