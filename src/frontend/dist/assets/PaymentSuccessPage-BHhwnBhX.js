import { u as useSearchParams, j as jsxRuntimeExports, L as Link, r as reactExports, S as Skeleton } from "./index-DZmC5jp6.js";
import { c as createLucideIcon, B as Button, s as useGetStripeSessionStatus } from "./use-backend-CUN1YRPA.js";
import { L as Layout, u as useCartStore } from "./Layout-6SIRM_zz.js";
import { C as CircleCheck } from "./circle-check-CDc7MBhF.js";
import { C as Clock } from "./clock-BFP33u6E.js";
import { P as Package } from "./package-DTRY-J4h.js";
import "./index-84E3WfRQ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode);
function StatusContent({
  sessionId,
  orderId
}) {
  const { data: status, isLoading } = useGetStripeSessionStatus(sessionId);
  const clearCart = useCartStore((s) => s.clearCart);
  const cartCleared = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if ((status == null ? void 0 : status.__kind__) === "completed" && !cartCleared.current) {
      cartCleared.current = true;
      clearCart();
    }
  }, [status, clearCart]);
  if (isLoading || !status) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center gap-5 w-full max-w-md",
        "data-ocid": "payment_success.loading_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-24 h-24 rounded-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-60" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-72" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-52" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full rounded-2xl mt-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 w-full mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 flex-1 rounded-xl" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 flex-1 rounded-xl" })
          ] })
        ]
      }
    );
  }
  if (status.__kind__ === "failed") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center gap-5 w-full max-w-md text-center",
        "data-ocid": "payment_success.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full bg-destructive/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-12 h-12 text-destructive" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-display font-bold text-foreground", children: "Payment Failed" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-2 text-sm leading-relaxed max-w-sm", children: status.failed.error || "Something went wrong with your payment. Please try again." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              className: "bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-5 rounded-xl",
              "data-ocid": "payment_success.retry_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/cart", children: "Return to Cart" })
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center gap-5 w-full max-w-md text-center",
      "data-ocid": "payment_success.success_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full bg-green-500/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-12 h-12 text-green-500" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0 rounded-full bg-green-500/10 animate-ping opacity-30" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl font-display font-bold text-foreground", children: "Your order is confirmed!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-2 text-sm leading-relaxed", children: "Thank you for your order. We've received your payment and your food is being prepared." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full bg-card rounded-2xl shadow-subtle border border-border p-5 text-sm space-y-3", children: [
          orderId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Order ID" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "font-mono font-semibold text-foreground text-xs bg-muted px-2.5 py-1 rounded-lg truncate max-w-[180px]",
                title: orderId,
                children: orderId
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
              " Estimated delivery"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "30–45 min" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-3.5 h-3.5" }),
              " Status"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-600 font-semibold", children: "Confirmed & Preparing" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 w-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              className: "flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-5 rounded-xl",
              "data-ocid": "payment_success.view_orders_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/orders", children: "View Order History" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              variant: "outline",
              className: "flex-1 border-border font-semibold py-5 rounded-xl",
              "data-ocid": "payment_success.browse_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: "Browse More" })
            }
          )
        ] })
      ]
    }
  );
}
function PaymentSuccessPage() {
  const [params] = useSearchParams();
  const sessionId = params.get("session_id") ?? "";
  const orderId = params.get("order_id");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { hideFooter: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-[80vh] flex flex-col items-center justify-center px-6 py-16",
      "data-ocid": "payment_success.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full max-w-md mb-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 rounded-full gradient-accent opacity-70" }) }),
        sessionId ? /* @__PURE__ */ jsxRuntimeExports.jsx(StatusContent, { sessionId, orderId }) : (
          /* No session_id — generic success fallback */
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center gap-5 w-full max-w-md text-center",
              "data-ocid": "payment_success.success_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full bg-green-500/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-12 h-12 text-green-500" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl font-display font-bold text-foreground", children: "Payment Successful" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-2 text-sm", children: "Your order is on its way. Estimated delivery: 30–45 min." })
                ] }),
                orderId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full bg-card rounded-2xl border border-border shadow-subtle p-4 text-sm flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Order ID" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-mono text-xs font-semibold text-foreground bg-muted px-2 py-1 rounded truncate max-w-[180px]",
                      title: orderId,
                      children: orderId
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 w-full", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      asChild: true,
                      className: "flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-5 rounded-xl",
                      "data-ocid": "payment_success.view_orders_button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/orders", children: "View Orders" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      asChild: true,
                      variant: "outline",
                      className: "flex-1 border-border font-semibold py-5 rounded-xl",
                      "data-ocid": "payment_success.browse_button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: "Browse More" })
                    }
                  )
                ] })
              ]
            }
          )
        )
      ]
    }
  ) });
}
export {
  PaymentSuccessPage as default
};
