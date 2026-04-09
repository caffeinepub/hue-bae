import { u as useCart, j as jsxRuntimeExports, S as Skeleton, L as Link } from "./index-D1AkycUT.js";
import { c as createLucideIcon, B as Button } from "./sparkles-BjDtMjPl.js";
import { S as Separator } from "./separator-DUBqPi9V.js";
import { u as useListProducts } from "./useProducts-Coo6h2JB.js";
import { L as Layout, S as ShoppingBag } from "./Layout-BDCl7CVW.js";
import { m as motion } from "./proxy-BRkGP009.js";
import { M as Minus, P as Plus } from "./plus-CjOuw45t.js";
import { A as ArrowRight } from "./arrow-right-Bb0OaO7C.js";
import "./index-DN6p3mFg.js";
import "./badge-QWkH0-M6.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode);
function Cart() {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container px-4 md:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-3xl text-foreground", children: [
      "Your Bag",
      " ",
      itemCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-xl font-normal", children: [
        "(",
        itemCount,
        " items)"
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container px-4 md:px-8 py-8", children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: ["s0", "s1", "s2"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full rounded-xl" }, k)) }) : itemCount === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-24", "data-ocid": "cart-empty-state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-16 h-16 mx-auto mb-4 text-muted-foreground/30" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground mb-2", children: "Your bag is empty" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: "Add some nail polishes to get started!" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          asChild: true,
          size: "lg",
          className: "bg-primary text-primary-foreground",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", children: "Shop Now" })
        }
      )
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "lg:col-span-2 space-y-4",
          "data-ocid": "cart-items-list",
          children: enrichedItems.map((item, i) => {
            var _a;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.3, delay: i * 0.06 },
                className: "flex items-center gap-4 bg-card rounded-xl border border-border p-4",
                "data-ocid": `cart-item-${item.productId}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-16 h-16 rounded-xl shrink-0 border border-border",
                      style: {
                        backgroundColor: item.product ? `${item.product.colorHex}22` : void 0
                      },
                      children: item.product && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-8 h-8 rounded-full",
                          style: { backgroundColor: item.product.colorHex }
                        }
                      ) })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground truncate", children: ((_a = item.product) == null ? void 0 : _a.name) ?? "Loading..." }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      "₹",
                      (item.product ? Number(item.product.price) : 0).toFixed(0),
                      " ",
                      "each"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center border border-input rounded-lg overflow-hidden shrink-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth",
                        onClick: () => Number(item.quantity) > 1 ? updateItem(
                          item.productId,
                          BigInt(Number(item.quantity) - 1)
                        ) : removeItem(item.productId),
                        "aria-label": "Decrease",
                        "data-ocid": `cart-item-decrease-${item.productId}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3.5 h-3.5" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-8 text-center text-sm font-medium text-foreground", children: Number(item.quantity) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth",
                        onClick: () => updateItem(
                          item.productId,
                          BigInt(Number(item.quantity) + 1)
                        ),
                        "aria-label": "Increase",
                        "data-ocid": `cart-item-increase-${item.productId}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" })
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground w-16 text-right shrink-0", children: [
                    "₹",
                    ((item.product ? Number(item.product.price) : 0) * Number(item.quantity)).toFixed(0)
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "p-1.5 text-muted-foreground hover:text-destructive transition-smooth",
                      onClick: () => removeItem(item.productId),
                      "aria-label": "Remove item",
                      "data-ocid": `cart-item-remove-${item.productId}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                    }
                  )
                ]
              },
              item.productId.toString()
            );
          })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-xl border border-border p-6 sticky top-24",
          "data-ocid": "cart-summary",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground mb-4", children: "Order Summary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "Subtotal (",
                  itemCount,
                  " items)"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "₹",
                  subtotal.toFixed(0)
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Delivery" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-medium", children: "Calculated at checkout" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Payment" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Cash on Delivery" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mb-4 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "🇮🇳" }),
              " Delivery within India only"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-display font-bold text-foreground mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "₹",
                subtotal.toFixed(0)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                asChild: true,
                size: "lg",
                className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold",
                "data-ocid": "cart-checkout-btn",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/checkout", children: [
                  "Proceed to Checkout",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-2" })
                ] })
              }
            )
          ]
        }
      ) })
    ] }) }) })
  ] });
}
export {
  Cart as default
};
