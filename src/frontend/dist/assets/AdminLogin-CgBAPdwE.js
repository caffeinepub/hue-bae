import { b as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-D1AkycUT.js";
import { c as createLucideIcon, S as Sparkles, B as Button } from "./sparkles-BjDtMjPl.js";
import { I as Input } from "./input-DkFLuBgg.js";
import { L as Label } from "./label-BlOzSgOV.js";
import { u as ue } from "./index-SVEsUnnf.js";
import { b as useAdminLogin } from "./useOrders-BuMXBXzo.js";
import { m as motion } from "./proxy-BRkGP009.js";
import "./index-DN6p3mFg.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode);
function AdminLogin() {
  const navigate = useNavigate();
  const adminLogin = useAdminLogin();
  const [username, setUsername] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await adminLogin.mutateAsync({ username, password });
      if (result.__kind__ === "ok") {
        localStorage.setItem("admin_token", result.ok);
        navigate({ to: "/admin/orders" });
      } else {
        ue.error("Invalid credentials. Please try again.");
      }
    } catch {
      ue.error("Login failed. Please try again.");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-background flex items-center justify-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5 },
      className: "w-full max-w-md",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-6 h-6 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-2xl text-foreground", children: [
              "Hue",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "&" }),
              "Bae"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl text-foreground mb-1", children: "Admin Portal" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Sign in to manage orders" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border p-8 shadow-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center w-12 h-12 rounded-xl bg-primary/15 mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-5 h-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "username", children: "Username" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "username",
                  type: "text",
                  placeholder: "admin",
                  value: username,
                  onChange: (e) => setUsername(e.target.value),
                  required: true,
                  autoComplete: "username",
                  "data-ocid": "admin-username-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "password", children: "Password" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "password",
                  type: "password",
                  placeholder: "••••••••",
                  value: password,
                  onChange: (e) => setPassword(e.target.value),
                  required: true,
                  autoComplete: "current-password",
                  "data-ocid": "admin-password-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                size: "lg",
                className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold",
                disabled: adminLogin.isPending,
                "data-ocid": "admin-login-btn",
                children: adminLogin.isPending ? "Signing in..." : "Sign In"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
export {
  AdminLogin as default
};
