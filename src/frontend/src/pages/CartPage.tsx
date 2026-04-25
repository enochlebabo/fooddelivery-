import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  UtensilsCrossed,
} from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import type { ShoppingItem } from "../backend";
import { Layout } from "../components/Layout";
import {
  useCreateCheckoutSession,
  useCreateOrder,
  useGetRestaurant,
} from "../hooks/use-backend";
import { useCartStore } from "../store/cart";

const DELIVERY_FEE = 3.99;
const TAX_RATE = 0.08;

function CartItemRow({
  item,
  idx,
  onDecrement,
  onIncrement,
  onRemove,
}: {
  item: {
    itemId: string;
    name: string;
    price: number;
    quantity: number;
    imageUrl?: string;
  };
  idx: number;
  onDecrement: () => void;
  onIncrement: () => void;
  onRemove: () => void;
}) {
  return (
    <div
      className="flex items-center gap-4 py-5 border-b border-border last:border-0"
      data-ocid={`cart.item.${idx + 1}`}
    >
      {/* Image */}
      <div className="w-20 h-20 rounded-xl overflow-hidden bg-muted flex-shrink-0 shadow-subtle">
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <UtensilsCrossed className="w-8 h-8 text-muted-foreground" />
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-foreground truncate">{item.name}</p>
        <p className="text-accent font-bold mt-0.5">
          ${item.price.toFixed(2)} each
        </p>
        <p className="text-muted-foreground text-xs mt-0.5">
          Line total: ${(item.price * item.quantity).toFixed(2)}
        </p>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <button
          type="button"
          onClick={onDecrement}
          className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
          aria-label="Decrease quantity"
          data-ocid={`cart.decrease_button.${idx + 1}`}
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
        <span className="w-7 text-center font-semibold text-foreground">
          {item.quantity}
        </span>
        <button
          type="button"
          onClick={onIncrement}
          className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center hover:opacity-90 transition-opacity"
          aria-label="Increase quantity"
          data-ocid={`cart.increase_button.${idx + 1}`}
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={onRemove}
          className="w-8 h-8 ml-1 rounded-full hover:bg-destructive/10 flex items-center justify-center transition-colors"
          aria-label="Remove item"
          data-ocid={`cart.delete_button.${idx + 1}`}
        >
          <Trash2 className="w-4 h-4 text-destructive" />
        </button>
      </div>
    </div>
  );
}

function RestaurantBadge({ restaurantId }: { restaurantId: string }) {
  const { data: restaurant, isLoading } = useGetRestaurant(restaurantId);
  if (isLoading) return <Skeleton className="h-5 w-36" />;
  if (!restaurant) return null;
  return (
    <span className="text-sm text-muted-foreground">
      Ordering from{" "}
      <Link
        to={`/restaurant/${restaurantId}`}
        className="text-accent font-semibold hover:underline"
      >
        {restaurant.name}
      </Link>
    </span>
  );
}

export default function CartPage() {
  const navigate = useNavigate();
  const {
    items,
    restaurantId,
    updateQuantity,
    removeItem,
    clearCart,
    cartTotal,
  } = useCartStore();
  const [notes, setNotes] = useState("");
  const [isCheckingOut, setIsCheckingOut] = useState(false);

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
          item_id: i.itemId,
        })),
      });

      const shoppingItems: Array<ShoppingItem> = [
        ...items.map((i) => ({
          productName: i.name,
          currency: "usd",
          quantity: BigInt(i.quantity),
          priceInCents: BigInt(Math.round(i.price * 100)),
          productDescription: "MealMesh Pro order item",
        })),
        {
          productName: "Delivery Fee",
          currency: "usd",
          quantity: BigInt(1),
          priceInCents: BigInt(Math.round(DELIVERY_FEE * 100)),
          productDescription: "Estimated flat delivery fee",
        },
      ];

      const origin = window.location.origin;
      const sessionUrl = await createCheckout({
        items: shoppingItems,
        successUrl: `${origin}/payment/success?session_id={CHECKOUT_SESSION_ID}&order_id=${order.id}`,
        cancelUrl: `${origin}/cart`,
      });

      window.location.href = sessionUrl;
    } catch (_err) {
      toast.error("Checkout failed. Please try again.");
      setIsCheckingOut(false);
    }
  };

  // Empty cart
  if (items.length === 0) {
    return (
      <Layout>
        <div
          className="max-w-2xl mx-auto px-6 py-28 flex flex-col items-center gap-6 text-center"
          data-ocid="cart.empty_state"
        >
          <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center shadow-subtle">
            <ShoppingBag className="w-12 h-12 text-muted-foreground" />
          </div>
          <div>
            <h2 className="text-2xl font-display font-bold text-foreground">
              Your cart is empty
            </h2>
            <p className="text-muted-foreground mt-2">
              Add items from a restaurant to get started.
            </p>
          </div>
          <Button
            onClick={() => navigate("/")}
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-5"
            data-ocid="cart.browse_button"
          >
            Browse Restaurants
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
        data-ocid="cart.page"
      >
        {/* Page heading */}
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground">
            Your Cart
          </h1>
          {restaurantId && (
            <div className="mt-1">
              <RestaurantBadge restaurantId={restaurantId} />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Items panel */}
          <div className="lg:col-span-2 bg-card rounded-2xl shadow-subtle border border-border p-6">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-semibold text-foreground text-lg">
                Items ({items.reduce((s, i) => s + i.quantity, 0)})
              </h2>
              <button
                type="button"
                onClick={clearCart}
                className="text-xs text-muted-foreground hover:text-destructive transition-colors font-medium"
                data-ocid="cart.clear_button"
              >
                Clear all
              </button>
            </div>

            {items.map((item, idx) => (
              <CartItemRow
                key={item.itemId}
                item={item}
                idx={idx}
                onDecrement={() =>
                  updateQuantity(item.itemId, item.quantity - 1)
                }
                onIncrement={() =>
                  updateQuantity(item.itemId, item.quantity + 1)
                }
                onRemove={() => removeItem(item.itemId)}
              />
            ))}

            {/* Notes */}
            <div className="mt-6">
              <label
                htmlFor="order-notes"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Order Notes{" "}
                <span className="text-muted-foreground font-normal">
                  (optional)
                </span>
              </label>
              <textarea
                id="order-notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Allergies, special requests, gate code…"
                rows={3}
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none transition-smooth"
                data-ocid="cart.notes_textarea"
              />
            </div>
          </div>

          {/* Order summary sidebar */}
          <div
            className="bg-card rounded-2xl shadow-subtle border border-border p-6 sticky top-24"
            data-ocid="cart.order_summary"
          >
            <h2 className="font-display font-bold text-xl text-foreground mb-5">
              Order Summary
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span className="font-medium text-foreground">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Delivery fee</span>
                <span className="font-medium text-foreground">
                  ${DELIVERY_FEE.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Estimated tax (8%)</span>
                <span className="font-medium text-foreground">
                  ${tax.toFixed(2)}
                </span>
              </div>
            </div>

            <Separator className="my-4" />

            <div className="flex justify-between items-center mb-6">
              <span className="font-bold text-foreground">Grand Total</span>
              <span className="text-accent font-bold text-2xl">
                ${total.toFixed(2)}
              </span>
            </div>

            <Button
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold py-6 text-base rounded-xl transition-smooth"
              onClick={handleCheckout}
              disabled={isCheckingOut}
              data-ocid="cart.checkout_button"
            >
              {isCheckingOut ? "Processing…" : "Proceed to Checkout"}
            </Button>

            <p className="text-xs text-muted-foreground text-center mt-3">
              Secure checkout powered by Stripe
            </p>

            <div className="mt-5 pt-5 border-t border-border text-xs text-muted-foreground space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-accent/20 text-accent flex items-center justify-center text-[10px] font-bold flex-shrink-0">
                  ✓
                </span>
                <span>Estimated delivery: 30–45 min</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-accent/20 text-accent flex items-center justify-center text-[10px] font-bold flex-shrink-0">
                  ✓
                </span>
                <span>Free cancellation before preparation</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
