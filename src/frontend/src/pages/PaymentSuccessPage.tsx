import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle2, Clock, Package, XCircle } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Layout } from "../components/Layout";
import { useGetStripeSessionStatus } from "../hooks/use-backend";
import { useCartStore } from "../store/cart";

function StatusContent({
  sessionId,
  orderId,
}: {
  sessionId: string;
  orderId: string | null;
}) {
  const { data: status, isLoading } = useGetStripeSessionStatus(sessionId);
  const clearCart = useCartStore((s) => s.clearCart);
  const cartCleared = useRef(false);

  useEffect(() => {
    if (status?.__kind__ === "completed" && !cartCleared.current) {
      cartCleared.current = true;
      clearCart();
    }
  }, [status, clearCart]);

  if (isLoading || !status) {
    return (
      <div
        className="flex flex-col items-center gap-5 w-full max-w-md"
        data-ocid="payment_success.loading_state"
      >
        <Skeleton className="w-24 h-24 rounded-full" />
        <Skeleton className="h-8 w-60" />
        <Skeleton className="h-4 w-72" />
        <Skeleton className="h-4 w-52" />
        <Skeleton className="h-32 w-full rounded-2xl mt-2" />
        <div className="flex gap-3 w-full mt-2">
          <Skeleton className="h-12 flex-1 rounded-xl" />
          <Skeleton className="h-12 flex-1 rounded-xl" />
        </div>
      </div>
    );
  }

  if (status.__kind__ === "failed") {
    return (
      <div
        className="flex flex-col items-center gap-5 w-full max-w-md text-center"
        data-ocid="payment_success.error_state"
      >
        <div className="w-24 h-24 rounded-full bg-destructive/10 flex items-center justify-center">
          <XCircle className="w-12 h-12 text-destructive" />
        </div>
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground">
            Payment Failed
          </h2>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed max-w-sm">
            {status.failed.error ||
              "Something went wrong with your payment. Please try again."}
          </p>
        </div>
        <Button
          asChild
          className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-5 rounded-xl"
          data-ocid="payment_success.retry_button"
        >
          <Link to="/cart">Return to Cart</Link>
        </Button>
      </div>
    );
  }

  return (
    <div
      className="flex flex-col items-center gap-5 w-full max-w-md text-center"
      data-ocid="payment_success.success_state"
    >
      {/* Animated success icon */}
      <div className="relative">
        <div className="w-24 h-24 rounded-full bg-green-500/10 flex items-center justify-center">
          <CheckCircle2 className="w-12 h-12 text-green-500" />
        </div>
        <span className="absolute inset-0 rounded-full bg-green-500/10 animate-ping opacity-30" />
      </div>

      <div>
        <h2 className="text-3xl font-display font-bold text-foreground">
          Your order is confirmed!
        </h2>
        <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
          Thank you for your order. We've received your payment and your food is
          being prepared.
        </p>
      </div>

      {/* Details card */}
      <div className="w-full bg-card rounded-2xl shadow-subtle border border-border p-5 text-sm space-y-3">
        {orderId && (
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Order ID</span>
            <span
              className="font-mono font-semibold text-foreground text-xs bg-muted px-2.5 py-1 rounded-lg truncate max-w-[180px]"
              title={orderId}
            >
              {orderId}
            </span>
          </div>
        )}
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" /> Estimated delivery
          </span>
          <span className="font-semibold text-foreground">30–45 min</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground flex items-center gap-1.5">
            <Package className="w-3.5 h-3.5" /> Status
          </span>
          <span className="text-green-600 font-semibold">
            Confirmed &amp; Preparing
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 w-full">
        <Button
          asChild
          className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-5 rounded-xl"
          data-ocid="payment_success.view_orders_button"
        >
          <Link to="/orders">View Order History</Link>
        </Button>
        <Button
          asChild
          variant="outline"
          className="flex-1 border-border font-semibold py-5 rounded-xl"
          data-ocid="payment_success.browse_button"
        >
          <Link to="/">Browse More</Link>
        </Button>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  const [params] = useSearchParams();
  const sessionId = params.get("session_id") ?? "";
  const orderId = params.get("order_id");

  return (
    <Layout hideFooter>
      <div
        className="min-h-[80vh] flex flex-col items-center justify-center px-6 py-16"
        data-ocid="payment_success.page"
      >
        {/* Accent strip */}
        <div className="w-full max-w-md mb-10">
          <div className="h-1.5 rounded-full gradient-accent opacity-70" />
        </div>

        {sessionId ? (
          <StatusContent sessionId={sessionId} orderId={orderId} />
        ) : (
          /* No session_id — generic success fallback */
          <div
            className="flex flex-col items-center gap-5 w-full max-w-md text-center"
            data-ocid="payment_success.success_state"
          >
            <div className="w-24 h-24 rounded-full bg-green-500/10 flex items-center justify-center">
              <CheckCircle2 className="w-12 h-12 text-green-500" />
            </div>
            <div>
              <h2 className="text-3xl font-display font-bold text-foreground">
                Payment Successful
              </h2>
              <p className="text-muted-foreground mt-2 text-sm">
                Your order is on its way. Estimated delivery: 30–45 min.
              </p>
            </div>
            {orderId && (
              <div className="w-full bg-card rounded-2xl border border-border shadow-subtle p-4 text-sm flex justify-between">
                <span className="text-muted-foreground">Order ID</span>
                <span
                  className="font-mono text-xs font-semibold text-foreground bg-muted px-2 py-1 rounded truncate max-w-[180px]"
                  title={orderId}
                >
                  {orderId}
                </span>
              </div>
            )}
            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <Button
                asChild
                className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-5 rounded-xl"
                data-ocid="payment_success.view_orders_button"
              >
                <Link to="/orders">View Orders</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="flex-1 border-border font-semibold py-5 rounded-xl"
                data-ocid="payment_success.browse_button"
              >
                <Link to="/">Browse More</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
