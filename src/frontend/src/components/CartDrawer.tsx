import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCartStore } from "../store/cart";

const DELIVERY_FEE = 3.99;

export function CartDrawer() {
  const navigate = useNavigate();
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    clearCart,
    cartTotal,
    cartCount,
  } = useCartStore();

  const subtotal = cartTotal();
  const total = subtotal + (items.length > 0 ? DELIVERY_FEE : 0);

  const handleCheckout = () => {
    closeCart();
    navigate("/cart");
  };

  return (
    <Sheet open={isOpen} onOpenChange={(o) => !o && closeCart()}>
      <SheetContent
        side="right"
        className="w-full max-w-sm flex flex-col bg-card border-l border-border p-0"
        data-ocid="cart.sheet"
      >
        <SheetHeader className="px-6 py-5 border-b border-border">
          <div className="flex items-center justify-between">
            <SheetTitle className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-accent" />
              Your Cart
              {cartCount() > 0 && (
                <Badge className="bg-accent text-accent-foreground text-xs px-2">
                  {cartCount()}
                </Badge>
              )}
            </SheetTitle>
            <button
              onClick={closeCart}
              type="button"
              className="rounded-full p-1.5 hover:bg-muted transition-colors"
              aria-label="Close cart"
              data-ocid="cart.close_button"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </SheetHeader>

        {items.length === 0 ? (
          <div
            className="flex-1 flex flex-col items-center justify-center gap-3 px-6"
            data-ocid="cart.empty_state"
          >
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
              <ShoppingBag className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-foreground font-medium">Your cart is empty</p>
            <p className="text-muted-foreground text-sm text-center">
              Add items from a restaurant to get started
            </p>
            <Button
              variant="outline"
              className="mt-2"
              onClick={closeCart}
              data-ocid="cart.browse_button"
            >
              Browse Restaurants
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.map((item, idx) => (
                <div
                  key={item.itemId}
                  className="flex gap-3"
                  data-ocid={`cart.item.${idx + 1}`}
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground text-sm truncate">
                      {item.name}
                    </p>
                    <p className="text-accent font-semibold text-sm mt-0.5">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.itemId, item.quantity - 1)
                      }
                      className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                      aria-label="Decrease quantity"
                      data-ocid={`cart.decrease_button.${idx + 1}`}
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.itemId, item.quantity + 1)
                      }
                      className="w-7 h-7 rounded-full bg-accent text-accent-foreground flex items-center justify-center hover:opacity-90 transition-opacity"
                      aria-label="Increase quantity"
                      data-ocid={`cart.increase_button.${idx + 1}`}
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(item.itemId)}
                      className="w-7 h-7 ml-1 rounded-full hover:bg-destructive/10 flex items-center justify-center transition-colors"
                      aria-label="Remove item"
                      data-ocid={`cart.delete_button.${idx + 1}`}
                    >
                      <Trash2 className="w-3.5 h-3.5 text-destructive" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-6 py-5 border-t border-border space-y-3">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Delivery fee</span>
                <span>${DELIVERY_FEE.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between font-semibold text-foreground">
                <span>Total</span>
                <span className="text-accent text-lg">${total.toFixed(2)}</span>
              </div>

              <Button
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-6 text-base"
                onClick={handleCheckout}
                data-ocid="cart.checkout_button"
              >
                Proceed to Checkout
              </Button>

              <button
                type="button"
                onClick={clearCart}
                className="w-full text-center text-xs text-muted-foreground hover:text-destructive transition-colors py-1"
                data-ocid="cart.clear_button"
              >
                Clear cart
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
