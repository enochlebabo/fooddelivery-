import { a as useNavigate, r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-DZmC5jp6.js";
import { L as Layout, S as ShoppingBag, B as Badge } from "./Layout-6SIRM_zz.js";
import { c as createLucideIcon, k as useGetOrders, B as Button, U as UtensilsCrossed, O as OrderStatus } from "./use-backend-CUN1YRPA.js";
import { P as Package } from "./package-DTRY-J4h.js";
import { C as Clock } from "./clock-BFP33u6E.js";
import { C as ChevronUp, a as ChevronDown } from "./chevron-up-CGFaCmRe.js";
import { M as MapPin } from "./map-pin-CDT3x4Ay.js";
import "./index-84E3WfRQ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode);
const STATUS_CONFIG = {
  [OrderStatus.pending]: {
    label: "Pending",
    className: "bg-amber-500/10 text-amber-600 border-amber-500/25"
  },
  [OrderStatus.preparing]: {
    label: "Preparing",
    className: "bg-accent/10 text-accent border-accent/25"
  },
  [OrderStatus.ready]: {
    label: "Ready",
    className: "bg-accent/15 text-accent border-accent/30"
  },
  [OrderStatus.out_for_delivery]: {
    label: "On the Way",
    className: "bg-primary/10 text-primary border-primary/25"
  },
  [OrderStatus.delivered]: {
    label: "Delivered",
    className: "bg-emerald-500/10 text-emerald-600 border-emerald-500/25"
  },
  [OrderStatus.cancelled]: {
    label: "Cancelled",
    className: "bg-destructive/10 text-destructive border-destructive/25"
  }
};
function OrderCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl shadow-subtle border border-border p-6 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-48" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-64" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-20" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-16 rounded-full" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-28 rounded-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-24 rounded-full" })
    ] })
  ] });
}
function OrdersPage() {
  const navigate = useNavigate();
  const { data: orders = [], isLoading } = useGetOrders();
  const [expandedId, setExpandedId] = reactExports.useState(null);
  const sorted = [...orders].sort(
    (a, b) => Number(b.created_at) - Number(a.created_at)
  );
  function toggleExpand(id) {
    setExpandedId((prev) => prev === id ? null : id);
  }
  function formatDate(ts) {
    return new Date(Number(ts) / 1e6).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }
  function formatTime(ts) {
    return new Date(Number(ts) / 1e6).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit"
    });
  }
  function buildItemSummary(items) {
    return items.slice(0, 3).map((it) => `${it.name} x${Number(it.quantity)}`).join(", ").concat(items.length > 3 ? `, +${items.length - 3} more` : "");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/30 min-h-full py-10", "data-ocid": "orders.page", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl gradient-navy flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-5 h-5 text-primary-foreground" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Order History" }),
        !isLoading && sorted.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
          sorted.length,
          " order",
          sorted.length !== 1 ? "s" : "",
          " placed"
        ] })
      ] })
    ] }),
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "orders.loading_state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(OrderCardSkeleton, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(OrderCardSkeleton, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(OrderCardSkeleton, {})
    ] }),
    !isLoading && sorted.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center py-24 gap-5 text-center",
        "data-ocid": "orders.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-12 h-12 text-muted-foreground/50" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold font-display text-foreground", children: "No orders yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xs text-sm", children: "Start exploring premium restaurants and place your first order." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => navigate("/"),
              className: "gradient-accent text-white border-0 gap-2",
              "data-ocid": "orders.browse_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(UtensilsCrossed, { className: "w-4 h-4" }),
                "Browse Restaurants"
              ]
            }
          )
        ]
      }
    ),
    !isLoading && sorted.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "orders.list", children: sorted.map((order, idx) => {
      const config = STATUS_CONFIG[order.status] ?? {
        label: order.status,
        className: "bg-muted text-muted-foreground border-border"
      };
      const isExpanded = expandedId === order.id;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-xl shadow-subtle border border-border overflow-hidden transition-smooth hover:shadow-elevated",
          "data-ocid": `orders.item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "w-full text-left p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset",
                onClick: () => toggleExpand(order.id),
                "aria-expanded": isExpanded,
                "data-ocid": `orders.item_toggle.${idx + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-xl gradient-navy flex items-center justify-center flex-shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UtensilsCrossed, { className: "w-5 h-5 text-primary-foreground/80" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 flex-wrap", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-foreground text-sm font-display truncate", children: [
                        "Order #",
                        order.id.slice(0, 10).toUpperCase()
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1 text-xs text-muted-foreground", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatDate(order.created_at) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatTime(order.created_at) })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1.5 truncate pr-4", children: buildItemSummary(order.items) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-2 flex-shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-accent text-lg leading-none", children: [
                        "$",
                        order.total.toFixed(2)
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Badge,
                        {
                          variant: "outline",
                          className: `text-xs font-medium border ${config.className}`,
                          children: config.label
                        }
                      )
                    ] })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 text-muted-foreground mt-1", children: isExpanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4" }) })
                ] })
              }
            ),
            isExpanded && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "border-t border-border bg-muted/20 px-6 py-5 space-y-5",
                "data-ocid": `orders.item_detail.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3", children: "Items" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: order.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex items-center justify-between text-sm",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 min-w-0 text-foreground", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 rounded-full bg-accent/10 text-accent text-xs font-bold flex items-center justify-center flex-shrink-0", children: Number(item.quantity) }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: item.name })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground flex-shrink-0 ml-4", children: [
                            "$",
                            (item.price * Number(item.quantity)).toFixed(
                              2
                            )
                          ] })
                        ]
                      },
                      item.item_id
                    )) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3 pt-3 border-t border-border", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: "Order Total" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-accent", children: [
                        "$",
                        order.total.toFixed(2)
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                    order.stripe_payment_id && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 p-3 rounded-lg bg-card border border-border", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4 text-accent mt-0.5 flex-shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Payment ID" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-foreground truncate mt-0.5", children: order.stripe_payment_id })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 p-3 rounded-lg bg-card border border-border", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-accent mt-0.5 flex-shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Delivery Address" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground mt-0.5", children: "Your registered address" })
                      ] })
                    ] })
                  ] })
                ]
              }
            )
          ]
        },
        order.id
      );
    }) })
  ] }) }) });
}
export {
  OrdersPage as default
};
