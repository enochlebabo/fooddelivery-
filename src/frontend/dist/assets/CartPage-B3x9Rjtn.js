import { a as useNavigate, r as reactExports, j as jsxRuntimeExports, d as ue, S as Skeleton, L as Link } from "./index-DZmC5jp6.js";
import { f as useCreateOrder, g as useCreateCheckoutSession, B as Button, d as useGetRestaurant, U as UtensilsCrossed } from "./use-backend-CUN1YRPA.js";
import { u as useCartStore, L as Layout, S as ShoppingBag, i as Separator, M as Minus, h as Plus, j as Trash2 } from "./Layout-6SIRM_zz.js";
import "./index-84E3WfRQ.js";
const DELIVERY_FEE = 3.99;
const TAX_RATE = 0.08;
function CartItemRow({
  item,
  idx,
  onDecrement,
  onIncrement,
  onRemove
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-4 py-5 border-b border-border last:border-0",
      "data-ocid": `cart.item.${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-xl overflow-hidden bg-muted flex-shrink-0 shadow-subtle", children: item.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: item.imageUrl,
            alt: item.name,
            className: "w-full h-full object-cover"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UtensilsCrossed, { className: "w-8 h-8 text-muted-foreground" }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground truncate", children: item.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-accent font-bold mt-0.5", children: [
            "$",
            item.price.toFixed(2),
            " each"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs mt-0.5", children: [
            "Line total: $",
            (item.price * item.quantity).toFixed(2)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onDecrement,
              className: "w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors",
              "aria-label": "Decrease quantity",
              "data-ocid": `cart.decrease_button.${idx + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3.5 h-3.5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-7 text-center font-semibold text-foreground", children: item.quantity }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onIncrement,
              className: "w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center hover:opacity-90 transition-opacity",
              "aria-label": "Increase quantity",
              "data-ocid": `cart.increase_button.${idx + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onRemove,
              className: "w-8 h-8 ml-1 rounded-full hover:bg-destructive/10 flex items-center justify-center transition-colors",
              "aria-label": "Remove item",
              "data-ocid": `cart.delete_button.${idx + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4 text-destructive" })
            }
          )
        ] })
      ]
    }
  );
}
function RestaurantBadge({ restaurantId }) {
  const { data: restaurant, isLoading } = useGetRestaurant(restaurantId);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-36" });
  if (!restaurant) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
    "Ordering from",
    " ",
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: `/restaurant/${restaurantId}`,
        className: "text-accent font-semibold hover:underline",
        children: restaurant.name
      }
    )
  ] });
}
function CartPage() {
  const navigate = useNavigate();
  const {
    items,
    restaurantId,
    updateQuantity,
    removeItem,
    clearCart,
    cartTotal
  } = useCartStore();
  const [notes, setNotes] = reactExports.useState("");
  const [isCheckingOut, setIsCheckingOut] = reactExports.useState(false);
  const { mutateAsync: createOrder } = useCreateOrder();
  const { mutateAsync: createCheckout } = useCreateCheckoutSession();
  const subtotal = cartTotal();
  const tax = subtotal * TAX_RATE;
  const total = subtotal + DELIVERY_FEE + tax;
  const handleCheckout = async () => {
    if (items.length === 0 || !restaurantId) return;
    setIsCheckingOut(true);
    try {
      const order = await createOrder({
        restaurant_id: restaurantId,
        total: Math.round(total * 100) / 100,
        items: items.map((i) => ({
          name: i.name,
          quantity: BigInt(i.quantity),
          price: i.price,
          item_id: i.itemId
        }))
      });
      const shoppingItems = [
        ...items.map((i) => ({
          productName: i.name,
          currency: "usd",
          quantity: BigInt(i.quantity),
          priceInCents: BigInt(Math.round(i.price * 100)),
          productDescription: "MealMesh Pro order item"
        })),
        {
          productName: "Delivery Fee",
          currency: "usd",
          quantity: BigInt(1),
          priceInCents: BigInt(Math.round(DELIVERY_FEE * 100)),
          productDescription: "Estimated flat delivery fee"
        }
      ];
      const origin = window.location.origin;
      const sessionUrl = await createCheckout({
        items: shoppingItems,
        successUrl: `${origin}/payment/success?session_id={CHECKOUT_SESSION_ID}&order_id=${order.id}`,
        cancelUrl: `${origin}/cart`
      });
      window.location.href = sessionUrl;
    } catch (_err) {
      ue.error("Checkout failed. Please try again.");
      setIsCheckingOut(false);
    }
  };
  if (items.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-2xl mx-auto px-6 py-28 flex flex-col items-center gap-6 text-center",
        "data-ocid": "cart.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full bg-muted flex items-center justify-center shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-12 h-12 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-display font-bold text-foreground", children: "Your cart is empty" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-2", children: "Add items from a restaurant to get started." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: () => navigate("/"),
              className: "bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-5",
              "data-ocid": "cart.browse_button",
              children: "Browse Restaurants"
            }
          )
        ]
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10",
      "data-ocid": "cart.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: "Your Cart" }),
          restaurantId && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RestaurantBadge, { restaurantId }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8 items-start", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 bg-card rounded-2xl shadow-subtle border border-border p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-foreground text-lg", children: [
                "Items (",
                items.reduce((s, i) => s + i.quantity, 0),
                ")"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: clearCart,
                  className: "text-xs text-muted-foreground hover:text-destructive transition-colors font-medium",
                  "data-ocid": "cart.clear_button",
                  children: "Clear all"
                }
              )
            ] }),
            items.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              CartItemRow,
              {
                item,
                idx,
                onDecrement: () => updateQuantity(item.itemId, item.quantity - 1),
                onIncrement: () => updateQuantity(item.itemId, item.quantity + 1),
                onRemove: () => removeItem(item.itemId)
              },
              item.itemId
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "label",
                {
                  htmlFor: "order-notes",
                  className: "block text-sm font-medium text-foreground mb-2",
                  children: [
                    "Order Notes",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal", children: "(optional)" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "textarea",
                {
                  id: "order-notes",
                  value: notes,
                  onChange: (e) => setNotes(e.target.value),
                  placeholder: "Allergies, special requests, gate code…",
                  rows: 3,
                  className: "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none transition-smooth",
                  "data-ocid": "cart.notes_textarea"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card rounded-2xl shadow-subtle border border-border p-6 sticky top-24",
              "data-ocid": "cart.order_summary",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground mb-5", children: "Order Summary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
                      "$",
                      subtotal.toFixed(2)
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Delivery fee" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
                      "$",
                      DELIVERY_FEE.toFixed(2)
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Estimated tax (8%)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
                      "$",
                      tax.toFixed(2)
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground", children: "Grand Total" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent font-bold text-2xl", children: [
                    "$",
                    total.toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    className: "w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold py-6 text-base rounded-xl transition-smooth",
                    onClick: handleCheckout,
                    disabled: isCheckingOut,
                    "data-ocid": "cart.checkout_button",
                    children: isCheckingOut ? "Processing…" : "Proceed to Checkout"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center mt-3", children: "Secure checkout powered by Stripe" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 pt-5 border-t border-border text-xs text-muted-foreground space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 rounded-full bg-accent/20 text-accent flex items-center justify-center text-[10px] font-bold flex-shrink-0", children: "✓" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Estimated delivery: 30–45 min" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 rounded-full bg-accent/20 text-accent flex items-center justify-center text-[10px] font-bold flex-shrink-0", children: "✓" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Free cancellation before preparation" })
                  ] })
                ] })
              ]
            }
          )
        ] })
      ]
    }
  ) });
}
export {
  CartPage as default
};
