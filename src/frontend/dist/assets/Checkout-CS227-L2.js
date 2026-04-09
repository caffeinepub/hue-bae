import { j as jsxRuntimeExports, c as cn, b as useNavigate, u as useCart, r as reactExports, L as Link, g as getSessionId } from "./index-D1AkycUT.js";
import { B as Badge } from "./badge-QWkH0-M6.js";
import { c as createLucideIcon, B as Button } from "./sparkles-BjDtMjPl.js";
import { I as Input } from "./input-DkFLuBgg.js";
import { L as Label } from "./label-BlOzSgOV.js";
import { S as Separator } from "./separator-DUBqPi9V.js";
import { u as ue } from "./index-SVEsUnnf.js";
import { u as usePlaceOrder } from "./useOrders-BuMXBXzo.js";
import { u as useListProducts } from "./useProducts-Coo6h2JB.js";
import { L as Layout } from "./Layout-BDCl7CVW.js";
import { P as Package, C as Clock } from "./package-CxaCVjF-.js";
import { A as ArrowLeft } from "./arrow-left-f-F_xj2z.js";
import { T as Truck } from "./truck-BhCdg5B5.js";
import { P as Phone, M as Mail, a as MapPin } from "./phone-Kx_Ms48h.js";
import "./index-DN6p3mFg.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
const NEARBY_KEYWORDS = [
  // Mumbai & surroundings
  "mumbai",
  "thane",
  "navi mumbai",
  "kalyan",
  "vasai",
  // Delhi & NCR
  "delhi",
  "new delhi",
  "noida",
  "gurgaon",
  "gurugram",
  "faridabad",
  "ghaziabad",
  // Bengaluru & surroundings
  "bengaluru",
  "bangalore",
  "electronic city",
  "whitefield",
  // Hyderabad & surroundings
  "hyderabad",
  "secunderabad",
  "cyberabad",
  // Chennai & surroundings
  "chennai",
  "tambaram",
  "avadi",
  // Kolkata & surroundings
  "kolkata",
  "calcutta",
  "howrah",
  "salt lake",
  // Pune & surroundings
  "pune",
  "pimpri",
  "chinchwad",
  // Ahmedabad & surroundings
  "ahmedabad",
  "gandhinagar",
  // Generic terms
  "metro",
  "city center",
  "downtown",
  "central",
  "local"
];
const MEDIUM_KEYWORDS = [
  "jaipur",
  "lucknow",
  "surat",
  "kochi",
  "cochin",
  "indore",
  "nagpur",
  "coimbatore",
  "chandigarh",
  "bhopal",
  "vadodara",
  "baroda",
  "patna",
  "visakhapatnam",
  "vizag",
  "agra",
  "varanasi",
  "banaras",
  "ludhiana",
  "amritsar",
  "meerut",
  "rajkot",
  "mysuru",
  "mysore",
  "jabalpur",
  "nashik",
  "aurangabad",
  "solapur",
  "hubli",
  "dharwad",
  "jodhpur",
  "raipur",
  "ranchi",
  "guwahati",
  "bhubaneswar",
  "madurai",
  "tiruchirappalli",
  "trichy",
  "salem",
  "tiruppur",
  "dehradun",
  "jammu",
  "kanpur",
  "allahabad",
  "prayagraj",
  "suburban",
  "outskirts",
  "district"
];
function getDeliveryTier(location) {
  const lower = location.toLowerCase();
  if (NEARBY_KEYWORDS.some((kw) => lower.includes(kw))) return "nearby";
  if (MEDIUM_KEYWORDS.some((kw) => lower.includes(kw))) return "medium";
  return "far";
}
function getDeliveryLabel(location) {
  const tier = getDeliveryTier(location);
  if (tier === "nearby") return "1–2 days";
  if (tier === "medium") return "2–3 days";
  return "3–5 days";
}
function Checkout() {
  const navigate = useNavigate();
  const { cartItems, itemCount, clearCart } = useCart();
  const { data: products = [] } = useListProducts();
  const placeOrder = usePlaceOrder();
  const [form, setForm] = reactExports.useState({
    customerName: "",
    phone: "",
    email: "",
    deliveryLocation: "",
    specialInstructions: ""
  });
  const enriched = cartItems.map((ci) => ({
    ...ci,
    product: products.find((p) => p.id === ci.productId)
  }));
  const subtotal = enriched.reduce((sum, item) => {
    return sum + (item.product ? Number(item.product.price) : 0) * Number(item.quantity);
  }, 0);
  const deliveryEstimate = form.deliveryLocation.trim() ? getDeliveryLabel(form.deliveryLocation) : null;
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.customerName || !form.phone || !form.email || !form.deliveryLocation) {
      ue.error("Please fill in all required fields.");
      return;
    }
    if (itemCount === 0) {
      ue.error("Your cart is empty.");
      return;
    }
    try {
      const order = await placeOrder.mutateAsync({
        sessionId: getSessionId(),
        customerName: form.customerName,
        phone: form.phone,
        email: form.email,
        deliveryLocation: form.deliveryLocation,
        specialInstructions: form.specialInstructions || void 0
      });
      await clearCart();
      navigate({
        to: "/order-confirmation/$id",
        params: { id: order.id.toString() }
      });
    } catch {
      ue.error("Failed to place order. Please try again.");
    }
  };
  if (itemCount === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "container px-4 md:px-8 py-24 text-center",
        "data-ocid": "checkout-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-16 h-16 mx-auto mb-4 text-muted-foreground/30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground mb-4", children: "Nothing to checkout" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, variant: "outline", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", children: "Continue Shopping" }) })
        ]
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border py-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container px-4 md:px-8 flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/cart",
          className: "text-muted-foreground hover:text-foreground transition-smooth",
          "data-ocid": "checkout-back-btn",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-5 h-5" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Checkout" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container px-4 md:px-8 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("form", { onSubmit: handleSubmit, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold text-lg text-foreground mb-5 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "w-5 h-5 text-primary" }),
            "Delivery Information"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Label,
                {
                  htmlFor: "customerName",
                  className: "flex items-center gap-1.5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-3.5 h-3.5 text-muted-foreground" }),
                    "Full Name ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "customerName",
                  placeholder: "Your full name",
                  value: form.customerName,
                  onChange: (e) => setForm({ ...form, customerName: e.target.value }),
                  required: true,
                  "data-ocid": "checkout-name-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Label,
                {
                  htmlFor: "phone",
                  className: "flex items-center gap-1.5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-3.5 h-3.5 text-muted-foreground" }),
                    "Phone Number ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "phone",
                  type: "tel",
                  placeholder: "+91 98765 43210",
                  value: form.phone,
                  onChange: (e) => setForm({ ...form, phone: e.target.value }),
                  required: true,
                  "data-ocid": "checkout-phone-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Label,
                {
                  htmlFor: "email",
                  className: "flex items-center gap-1.5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-3.5 h-3.5 text-muted-foreground" }),
                    "Email Address",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "email",
                  type: "email",
                  placeholder: "you@example.com",
                  value: form.email,
                  onChange: (e) => setForm({ ...form, email: e.target.value }),
                  required: true,
                  "data-ocid": "checkout-email-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Label,
                {
                  htmlFor: "deliveryLocation",
                  className: "flex items-center gap-1.5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5 text-muted-foreground" }),
                    "Delivery Location",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "deliveryLocation",
                  placeholder: "e.g. Bandra, Mumbai, Maharashtra",
                  value: form.deliveryLocation,
                  onChange: (e) => setForm({ ...form, deliveryLocation: e.target.value }),
                  required: true,
                  "data-ocid": "checkout-location-input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3 shrink-0" }),
                "We currently deliver within India only"
              ] }),
              deliveryEstimate && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-2 p-3 bg-primary/8 rounded-lg border border-primary/20 mt-2",
                  "data-ocid": "checkout-delivery-estimate",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-primary font-medium", children: [
                      "Estimated delivery:",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: deliveryEstimate })
                    ] })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "specialInstructions", children: "Special Instructions (optional)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "specialInstructions",
                  placeholder: "Any special delivery instructions...",
                  value: form.specialInstructions,
                  onChange: (e) => setForm({
                    ...form,
                    specialInstructions: e.target.value
                  }),
                  rows: 3,
                  "data-ocid": "checkout-instructions-input"
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold text-lg text-foreground mb-3 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-5 h-5 text-primary" }),
            "Payment Method"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-4 bg-muted/40 rounded-lg border-2 border-primary/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-5 h-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground text-sm", children: "Cash on Delivery" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Pay when your order arrives" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "ml-auto bg-primary/15 text-primary border-primary/30 text-xs", children: "Selected" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-xl border border-border p-6 sticky top-24",
          "data-ocid": "checkout-summary",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground mb-4", children: "Order Summary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 mb-4", children: enriched.map((item) => {
              var _a;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-2 text-sm",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-8 h-8 rounded-lg shrink-0",
                        style: {
                          backgroundColor: item.product ? `${item.product.colorHex}33` : void 0
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 min-w-0 text-foreground truncate", children: (_a = item.product) == null ? void 0 : _a.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground shrink-0", children: [
                      "×",
                      Number(item.quantity)
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-medium shrink-0 w-14 text-right", children: [
                      "₹",
                      ((item.product ? Number(item.product.price) : 0) * Number(item.quantity)).toFixed(0)
                    ] })
                  ]
                },
                item.productId.toString()
              );
            }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-display font-bold text-foreground text-lg mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "₹",
                subtotal.toFixed(0)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                size: "lg",
                className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold",
                disabled: placeOrder.isPending,
                "data-ocid": "checkout-place-order-btn",
                children: placeOrder.isPending ? "Placing Order..." : "Place Order"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center mt-3", children: "Cash on delivery — pay when it arrives" })
          ]
        }
      ) })
    ] }) }) }) })
  ] });
}
export {
  Checkout as default
};
