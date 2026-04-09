import { j as jsxRuntimeExports, L as Link, S as Skeleton, u as useCart } from "./index-D1AkycUT.js";
import { c as createLucideIcon, S as Sparkles, B as Button } from "./sparkles-BjDtMjPl.js";
import { C as Card, a as CardContent } from "./card-vZbA97Y3.js";
import { u as ue } from "./index-SVEsUnnf.js";
import { u as useListProducts } from "./useProducts-Coo6h2JB.js";
import { L as Layout, S as ShoppingBag } from "./Layout-BDCl7CVW.js";
import { m as motion } from "./proxy-BRkGP009.js";
import { A as ArrowRight } from "./arrow-right-Bb0OaO7C.js";
import { T as Truck } from "./truck-BhCdg5B5.js";
import "./badge-QWkH0-M6.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode);
const SKELETON_IDS = ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"];
const FEATURES = [
  {
    icon: Sparkles,
    title: "Jewel Tone Shades",
    description: "Vibrant, long-lasting colors inspired by precious gems."
  },
  {
    icon: Star,
    title: "Luxury Formula",
    description: "Chip-resistant, salon-quality finish from the first coat."
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Order today and receive your glam in 1–5 business days."
  }
];
function ProductCard({ product, index }) {
  const { addItem } = useCart();
  async function handleAddToCart() {
    try {
      await addItem(product.id, 1n);
      ue.success(`${product.name} added to bag!`);
    } catch {
      ue.error("Could not add item. Please try again.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { delay: index * 0.08, duration: 0.5 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "group overflow-hidden border border-border rounded-2xl hover:shadow-md transition-smooth", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/product/$id", params: { id: product.id.toString() }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative h-52 flex items-center justify-center overflow-hidden cursor-pointer",
            style: { backgroundColor: `${product.colorHex}22` },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute top-4 right-4 w-7 h-7 rounded-full border-2 border-white shadow-md",
                  style: { backgroundColor: product.colorHex }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-0 select-none group-hover:scale-105 transition-smooth", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-7 bg-foreground/90 rounded-t-sm" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-3 h-2 bg-foreground/80" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-10 h-20 rounded-b-lg shadow-inner relative overflow-hidden",
                    style: { backgroundColor: product.colorHex },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-white/10 w-1/3 rounded-full blur-sm ml-1" })
                  }
                )
              ] })
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/product/$id", params: { id: product.id.toString() }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm leading-tight line-clamp-2 hover:text-primary transition-colors duration-200", children: product.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-1 line-clamp-2", children: product.shortDescription })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-primary text-base", children: [
            "₹",
            Number(product.price)
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "outline",
                className: "flex-1 text-xs",
                asChild: true,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/product/$id", params: { id: product.id.toString() }, children: "View" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                className: "flex-1 text-xs bg-primary text-primary-foreground hover:bg-primary/90",
                disabled: !product.inStock,
                onClick: handleAddToCart,
                "data-ocid": "product-add-to-cart",
                children: "Add to Bag"
              }
            )
          ] })
        ] })
      ] })
    }
  );
}
function ProductSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "overflow-hidden rounded-2xl border border-border", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-52 w-full rounded-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 flex-1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 flex-1" })
      ] })
    ] })
  ] });
}
function Home() {
  const { data: products, isLoading } = useListProducts();
  const featured = (products == null ? void 0 : products.slice(0, 6)) ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative overflow-hidden bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container px-4 md:px-8 py-12 md:py-0 grid md:grid-cols-2 gap-8 min-h-[480px] items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: "space-y-6 py-8",
          initial: { opacity: 0, x: -32 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.6, ease: "easeOut" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4 text-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-body text-muted-foreground tracking-wide uppercase", children: "New Collection" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground", children: [
              "Hue&Bae: ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-shine", children: "Your Signature" }),
              " ",
              "Shine"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg leading-relaxed max-w-md", children: "Unveiling the new Jewel Tones Collection. Deep purples, coral pinks, warm golds — colours as bold as you are." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  asChild: true,
                  size: "lg",
                  className: "bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold px-8 rounded-full transition-smooth",
                  "data-ocid": "hero-shop-cta",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/shop", children: [
                    "Shop the Collection ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-2" })
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  asChild: true,
                  size: "lg",
                  variant: "outline",
                  className: "rounded-full border-border font-display transition-smooth",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", children: "Explore Shades" })
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "relative hidden md:flex justify-center items-center h-full py-8",
          initial: { opacity: 0, scale: 0.9 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.7, ease: "easeOut", delay: 0.1 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "/assets/generated/hero-nail-polish.dim_1200x600.jpg",
              alt: "Hue&Bae Jewel Tone nail polish collection on marble surface",
              className: "w-full max-w-lg h-80 object-cover rounded-2xl shadow-xl"
            }
          )
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/40 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container px-4 md:px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-6", children: FEATURES.map((feat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        className: "flex items-start gap-3",
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { delay: i * 0.1, duration: 0.5 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(feat.icon, { className: "w-5 h-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: feat.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-0.5 leading-relaxed", children: feat.description })
          ] })
        ]
      },
      feat.title
    )) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container px-4 md:px-8 py-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl text-foreground", children: "Trending Now" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Our most-loved jewel tone shades" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            asChild: true,
            variant: "ghost",
            className: "text-primary font-display font-semibold",
            "data-ocid": "view-all-products",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/shop", children: [
              "View All ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-1" })
            ] })
          }
        )
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
          "data-ocid": "products-loading",
          children: SKELETON_IDS.map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductSkeleton, {}, id))
        }
      ) : featured.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-16 space-y-3",
          "data-ocid": "products-empty",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-10 h-10 text-muted-foreground mx-auto" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body", children: "Products launching soon. Stay tuned!" })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
          "data-ocid": "trending-product-grid",
          children: featured.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ProductCard,
            {
              product,
              index: i
            },
            product.id.toString()
          ))
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container px-4 md:px-8 py-16 text-center space-y-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6 },
        className: "space-y-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-3xl md:text-4xl text-foreground", children: [
            "Find Your Perfect ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-shine", children: "Shade" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base max-w-xl mx-auto", children: "Explore our full collection of jewel-toned nail polishes. Filter by color, price, and more to discover the hue that speaks to you." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              size: "lg",
              className: "bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold rounded-full px-10 mt-4 transition-smooth",
              "data-ocid": "cta-shop-now",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", children: "Shop Now" })
            }
          )
        ]
      }
    ) }) })
  ] });
}
export {
  Home as default
};
