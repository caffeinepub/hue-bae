import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { Search, ShoppingBag, SlidersHorizontal, X } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import { useListProducts } from "../hooks/useProducts";
import { Layout } from "../layout/Layout";
import type { Product } from "../types";

type SortOption = "default" | "price-asc" | "price-desc" | "name-asc";

const SKELETON_IDS = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"];

function ProductCard({ product }: { product: Product }) {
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
    <Card className="group overflow-hidden border border-border rounded-2xl hover:shadow-md transition-smooth">
      <Link to="/product/$id" params={{ id: product.id.toString() }}>
        <div
          className="relative h-48 flex items-center justify-center cursor-pointer overflow-hidden"
          style={{ backgroundColor: `${product.colorHex}22` }}
        >
          <div
            className="absolute top-3 right-3 w-7 h-7 rounded-full border-2 border-white shadow-sm"
            style={{ backgroundColor: product.colorHex }}
          />
          {/* Nail polish bottle */}
          <div className="flex flex-col items-center gap-0 select-none group-hover:scale-105 transition-smooth">
            <div className="w-4 h-6 bg-foreground/90 rounded-t-sm" />
            <div className="w-3 h-2 bg-foreground/80" />
            <div
              className="w-10 h-16 rounded-b-lg shadow-inner relative overflow-hidden"
              style={{ backgroundColor: product.colorHex }}
            >
              <div className="absolute inset-0 bg-white/10 w-1/3 rounded-full blur-sm ml-1" />
            </div>
          </div>
        </div>
      </Link>

      <CardContent className="p-4 space-y-2">
        <Link
          to="/product/$id"
          params={{ id: product.id.toString() }}
          className="block"
        >
          <h3 className="font-display font-semibold text-foreground text-sm leading-tight line-clamp-2 hover:text-primary transition-colors duration-200">
            {product.name}
          </h3>
          <p className="text-muted-foreground text-xs mt-1 line-clamp-2">
            {product.shortDescription}
          </p>
        </Link>

        <div className="flex items-center justify-between pt-1">
          <span className="font-display font-bold text-primary">
            ₹{Number(product.price)}
          </span>
          {!product.inStock && (
            <Badge variant="secondary" className="text-[10px]">
              Out of Stock
            </Badge>
          )}
        </div>

        <Button
          size="sm"
          className="w-full text-xs bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth"
          disabled={!product.inStock}
          onClick={handleAddToCart}
          data-ocid="shop-add-to-cart"
        >
          <ShoppingBag className="w-3 h-3 mr-1.5" />
          Add to Bag
        </Button>
      </CardContent>
    </Card>
  );
}

function ProductSkeleton() {
  return (
    <Card className="overflow-hidden rounded-2xl border border-border">
      <Skeleton className="h-48 w-full rounded-none" />
      <CardContent className="p-4 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-5 w-16 mt-1" />
        <Skeleton className="h-8 w-full" />
      </CardContent>
    </Card>
  );
}

export default function Shop() {
  const { data: allProducts = [], isLoading } = useListProducts();

  const [search, setSearch] = useState("");
  const [colorFilter, setColorFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Extract unique colors from products
  const colorOptions = useMemo(() => {
    const seen = new Set<string>();
    return allProducts
      .filter((p) => {
        if (seen.has(p.colorHex)) return false;
        seen.add(p.colorHex);
        return true;
      })
      .map((p) => ({ hex: p.colorHex, name: p.name.split(" ")[0] }));
  }, [allProducts]);

  const filtered = useMemo(() => {
    let result = [...allProducts];

    if (search.trim()) {
      const kw = search.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(kw) ||
          p.shortDescription.toLowerCase().includes(kw) ||
          p.colorHex.toLowerCase().includes(kw),
      );
    }

    if (colorFilter && colorFilter !== "all") {
      result = result.filter((p) => p.colorHex === colorFilter);
    }

    if (sortBy === "price-asc")
      result.sort((a, b) => Number(a.price - b.price));
    if (sortBy === "price-desc")
      result.sort((a, b) => Number(b.price - a.price));
    if (sortBy === "name-asc")
      result.sort((a, b) => a.name.localeCompare(b.name));

    return result;
  }, [allProducts, search, colorFilter, sortBy]);

  function clearFilters() {
    setSearch("");
    setColorFilter("all");
    setSortBy("default");
  }

  const hasActiveFilters =
    search.trim() !== "" || colorFilter !== "all" || sortBy !== "default";

  return (
    <Layout>
      {/* Page header */}
      <section className="bg-card border-b border-border">
        <div className="container px-4 md:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-display font-bold text-3xl md:text-4xl text-foreground">
              Shop All Shades
            </h1>
            <p className="text-muted-foreground mt-1">
              {allProducts.length > 0
                ? `${allProducts.length} jewel tone polishes`
                : "Discover our full collection"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-muted/30 border-b border-border sticky top-16 z-40">
        <div className="container px-4 md:px-8 py-3">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
            {/* Search */}
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or color…"
                className="pl-9 bg-card border-border"
                data-ocid="shop-search-input"
              />
            </div>

            {/* Mobile toggle */}
            <Button
              variant="outline"
              size="sm"
              className="md:hidden flex items-center gap-2"
              onClick={() => setFiltersOpen(!filtersOpen)}
              data-ocid="shop-filters-toggle"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {hasActiveFilters && (
                <Badge className="h-4 w-4 p-0 text-[10px] bg-primary flex items-center justify-center">
                  !
                </Badge>
              )}
            </Button>

            {/* Desktop filters + mobile expanded */}
            <div
              className={`flex flex-col md:flex-row gap-3 ${filtersOpen ? "flex" : "hidden md:flex"}`}
            >
              {/* Color filter */}
              <div className="flex items-center gap-2">
                <Label className="text-xs text-muted-foreground whitespace-nowrap hidden md:block">
                  Color:
                </Label>
                <Select value={colorFilter} onValueChange={setColorFilter}>
                  <SelectTrigger
                    className="w-36 bg-card border-border text-sm"
                    data-ocid="shop-color-filter"
                  >
                    <SelectValue placeholder="All Colors" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Colors</SelectItem>
                    {colorOptions.map((c) => (
                      <SelectItem key={c.hex} value={c.hex}>
                        <div className="flex items-center gap-2">
                          <div
                            className="w-3 h-3 rounded-full border border-border"
                            style={{ backgroundColor: c.hex }}
                          />
                          {c.name}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Sort */}
              <div className="flex items-center gap-2">
                <Label className="text-xs text-muted-foreground whitespace-nowrap hidden md:block">
                  Sort:
                </Label>
                <Select
                  value={sortBy}
                  onValueChange={(v) => setSortBy(v as SortOption)}
                >
                  <SelectTrigger
                    className="w-36 bg-card border-border text-sm"
                    data-ocid="shop-sort-select"
                  >
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">Featured</SelectItem>
                    <SelectItem value="price-asc">
                      Price: Low to High
                    </SelectItem>
                    <SelectItem value="price-desc">
                      Price: High to Low
                    </SelectItem>
                    <SelectItem value="name-asc">Name: A–Z</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="text-muted-foreground text-xs flex items-center gap-1"
                  data-ocid="shop-clear-filters"
                >
                  <X className="w-3 h-3" />
                  Clear
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section className="bg-background flex-1">
        <div className="container px-4 md:px-8 py-8">
          {isLoading ? (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
              data-ocid="shop-products-loading"
            >
              {SKELETON_IDS.map((id) => (
                <ProductSkeleton key={id} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <motion.div
              className="text-center py-20 space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              data-ocid="shop-empty-state"
            >
              <div className="text-5xl">💅</div>
              <h3 className="font-display font-semibold text-lg text-foreground">
                No shades found
              </h3>
              <p className="text-muted-foreground text-sm">
                Try adjusting your search or filters.
              </p>
              <Button
                variant="outline"
                onClick={clearFilters}
                data-ocid="shop-empty-clear-filters"
              >
                Clear Filters
              </Button>
            </motion.div>
          ) : (
            <>
              <p className="text-muted-foreground text-sm mb-4">
                {filtered.length} {filtered.length === 1 ? "shade" : "shades"}{" "}
                found
              </p>
              <div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
                data-ocid="shop-product-grid"
              >
                {filtered.map((product, i) => (
                  <motion.div
                    key={product.id.toString()}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: Math.min(i * 0.05, 0.4),
                      duration: 0.45,
                    }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </Layout>
  );
}
