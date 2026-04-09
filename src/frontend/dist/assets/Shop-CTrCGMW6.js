import { r as reactExports, j as jsxRuntimeExports, S as Skeleton, u as useCart, L as Link } from "./index-D1AkycUT.js";
import { B as Badge } from "./badge-QWkH0-M6.js";
import { c as createLucideIcon, B as Button } from "./sparkles-BjDtMjPl.js";
import { C as Card, a as CardContent } from "./card-vZbA97Y3.js";
import { I as Input } from "./input-DkFLuBgg.js";
import { L as Label } from "./label-BlOzSgOV.js";
import { S as Search, a as Select, b as SelectTrigger, c as SelectValue, d as SelectContent, e as SelectItem } from "./select-apo5AtLw.js";
import { u as ue } from "./index-SVEsUnnf.js";
import { u as useListProducts } from "./useProducts-Coo6h2JB.js";
import { L as Layout, X, S as ShoppingBag } from "./Layout-BDCl7CVW.js";
import { m as motion } from "./proxy-BRkGP009.js";
import "./index-DN6p3mFg.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
const SKELETON_IDS = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"];
function ProductCard({ product }) {
  const { addItem } = useCart();
  async function handleAddToCart() {
    try {
      await addItem(product.id, 1n);
      ue.success(`${product.name} added to bag!`);
    } catch {
      ue.error("Could not add item. Please try again.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "group overflow-hidden border border-border rounded-2xl hover:shadow-md transition-smooth", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/product/$id", params: { id: product.id.toString() }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative h-48 flex items-center justify-center cursor-pointer overflow-hidden",
        style: { backgroundColor: `${product.colorHex}22` },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-3 right-3 w-7 h-7 rounded-full border-2 border-white shadow-sm",
              style: { backgroundColor: product.colorHex }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-0 select-none group-hover:scale-105 transition-smooth", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-6 bg-foreground/90 rounded-t-sm" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-3 h-2 bg-foreground/80" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-10 h-16 rounded-b-lg shadow-inner relative overflow-hidden",
                style: { backgroundColor: product.colorHex },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-white/10 w-1/3 rounded-full blur-sm ml-1" })
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/product/$id",
          params: { id: product.id.toString() },
          className: "block",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm leading-tight line-clamp-2 hover:text-primary transition-colors duration-200", children: product.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-1 line-clamp-2", children: product.shortDescription })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-primary", children: [
          "₹",
          Number(product.price)
        ] }),
        !product.inStock && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-[10px]", children: "Out of Stock" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          className: "w-full text-xs bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth",
          disabled: !product.inStock,
          onClick: handleAddToCart,
          "data-ocid": "shop-add-to-cart",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-3 h-3 mr-1.5" }),
            "Add to Bag"
          ]
        }
      )
    ] })
  ] });
}
function ProductSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "overflow-hidden rounded-2xl border border-border", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full rounded-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 mt-1" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full" })
    ] })
  ] });
}
function Shop() {
  const { data: allProducts = [], isLoading } = useListProducts();
  const [search, setSearch] = reactExports.useState("");
  const [colorFilter, setColorFilter] = reactExports.useState("all");
  const [sortBy, setSortBy] = reactExports.useState("default");
  const [filtersOpen, setFiltersOpen] = reactExports.useState(false);
  const colorOptions = reactExports.useMemo(() => {
    const seen = /* @__PURE__ */ new Set();
    return allProducts.filter((p) => {
      if (seen.has(p.colorHex)) return false;
      seen.add(p.colorHex);
      return true;
    }).map((p) => ({ hex: p.colorHex, name: p.name.split(" ")[0] }));
  }, [allProducts]);
  const filtered = reactExports.useMemo(() => {
    let result = [...allProducts];
    if (search.trim()) {
      const kw = search.trim().toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(kw) || p.shortDescription.toLowerCase().includes(kw) || p.colorHex.toLowerCase().includes(kw)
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
  const hasActiveFilters = search.trim() !== "" || colorFilter !== "all" || sortBy !== "default";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container px-4 md:px-8 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl md:text-4xl text-foreground", children: "Shop All Shades" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: allProducts.length > 0 ? `${allProducts.length} jewel tone polishes` : "Discover our full collection" })
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 border-b border-border sticky top-16 z-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container px-4 md:px-8 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row gap-3 items-stretch md:items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 max-w-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: search,
            onChange: (e) => setSearch(e.target.value),
            placeholder: "Search by name or color…",
            className: "pl-9 bg-card border-border",
            "data-ocid": "shop-search-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          className: "md:hidden flex items-center gap-2",
          onClick: () => setFiltersOpen(!filtersOpen),
          "data-ocid": "shop-filters-toggle",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "w-4 h-4" }),
            "Filters",
            hasActiveFilters && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "h-4 w-4 p-0 text-[10px] bg-primary flex items-center justify-center", children: "!" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: `flex flex-col md:flex-row gap-3 ${filtersOpen ? "flex" : "hidden md:flex"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground whitespace-nowrap hidden md:block", children: "Color:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: colorFilter, onValueChange: setColorFilter, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectTrigger,
                  {
                    className: "w-36 bg-card border-border text-sm",
                    "data-ocid": "shop-color-filter",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All Colors" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Colors" }),
                  colorOptions.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c.hex, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-3 h-3 rounded-full border border-border",
                        style: { backgroundColor: c.hex }
                      }
                    ),
                    c.name
                  ] }) }, c.hex))
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground whitespace-nowrap hidden md:block", children: "Sort:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: sortBy,
                  onValueChange: (v) => setSortBy(v),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        className: "w-36 bg-card border-border text-sm",
                        "data-ocid": "shop-sort-select",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Sort by" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "default", children: "Featured" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "price-asc", children: "Price: Low to High" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "price-desc", children: "Price: High to Low" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "name-asc", children: "Name: A–Z" })
                    ] })
                  ]
                }
              )
            ] }),
            hasActiveFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                size: "sm",
                onClick: clearFilters,
                className: "text-muted-foreground text-xs flex items-center gap-1",
                "data-ocid": "shop-clear-filters",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" }),
                  "Clear"
                ]
              }
            )
          ]
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container px-4 md:px-8 py-8", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5",
        "data-ocid": "shop-products-loading",
        children: SKELETON_IDS.map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductSkeleton, {}, id))
      }
    ) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        className: "text-center py-20 space-y-4",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        "data-ocid": "shop-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-5xl", children: "💅" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-lg text-foreground", children: "No shades found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Try adjusting your search or filters." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: clearFilters,
              "data-ocid": "shop-empty-clear-filters",
              children: "Clear Filters"
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mb-4", children: [
        filtered.length,
        " ",
        filtered.length === 1 ? "shade" : "shades",
        " ",
        "found"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5",
          "data-ocid": "shop-product-grid",
          children: filtered.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: {
                delay: Math.min(i * 0.05, 0.4),
                duration: 0.45
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product })
            },
            product.id.toString()
          ))
        }
      )
    ] }) }) })
  ] });
}
export {
  Shop as default
};
