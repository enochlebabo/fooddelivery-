import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ChevronDown,
  ChevronUp,
  Clock,
  CreditCard,
  MapPin,
  Package,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { OrderStatus } from "../backend";
import { Layout } from "../components/Layout";
import { useGetOrders } from "../hooks/use-backend";

interface StatusConfig {
  label: string;
  className: string;
}

const STATUS_CONFIG: Record<string, StatusConfig> = {
  [OrderStatus.pending]: {
    label: "Pending",
    className: "bg-amber-500/10 text-amber-600 border-amber-500/25",
  },
  [OrderStatus.preparing]: {
    label: "Preparing",
    className: "bg-accent/10 text-accent border-accent/25",
  },
  [OrderStatus.ready]: {
    label: "Ready",
    className: "bg-accent/15 text-accent border-accent/30",
  },
  [OrderStatus.out_for_delivery]: {
    label: "On the Way",
    className: "bg-primary/10 text-primary border-primary/25",
  },
  [OrderStatus.delivered]: {
    label: "Delivered",
    className: "bg-emerald-500/10 text-emerald-600 border-emerald-500/25",
  },
  [OrderStatus.cancelled]: {
    label: "Cancelled",
    className: "bg-destructive/10 text-destructive border-destructive/25",
  },
};

function OrderCardSkeleton() {
  return (
    <div className="bg-card rounded-xl shadow-subtle border border-border p-6 space-y-4">
      <div className="flex items-start justify-between">
        <div className="space-y-2 flex-1">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-4 w-64" />
        </div>
        <div className="text-right space-y-2">
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
      </div>
      <div className="flex gap-2">
        <Skeleton className="h-6 w-28 rounded-full" />
        <Skeleton className="h-6 w-24 rounded-full" />
      </div>
    </div>
  );
}

export default function OrdersPage() {
  const navigate = useNavigate();
  const { data: orders = [], isLoading } = useGetOrders();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const sorted = [...orders].sort(
    (a, b) => Number(b.created_at) - Number(a.created_at),
  );

  function toggleExpand(id: string) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  function formatDate(ts: bigint) {
    return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  function formatTime(ts: bigint) {
    return new Date(Number(ts) / 1_000_000).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function buildItemSummary(
    items: Array<{
      name: string;
      quantity: bigint;
      price: number;
      item_id: string;
    }>,
  ): string {
    return items
      .slice(0, 3)
      .map((it) => `${it.name} x${Number(it.quantity)}`)
      .join(", ")
      .concat(items.length > 3 ? `, +${items.length - 3} more` : "");
  }

  return (
    <Layout>
      <div className="bg-muted/30 min-h-full py-10" data-ocid="orders.page">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Header */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-navy flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-display font-bold text-foreground">
                Order History
              </h1>
              {!isLoading && sorted.length > 0 && (
                <p className="text-sm text-muted-foreground">
                  {sorted.length} order{sorted.length !== 1 ? "s" : ""} placed
                </p>
              )}
            </div>
          </div>

          {/* Loading skeletons */}
          {isLoading && (
            <div className="space-y-4" data-ocid="orders.loading_state">
              <OrderCardSkeleton />
              <OrderCardSkeleton />
              <OrderCardSkeleton />
            </div>
          )}

          {/* Empty state */}
          {!isLoading && sorted.length === 0 && (
            <div
              className="flex flex-col items-center py-24 gap-5 text-center"
              data-ocid="orders.empty_state"
            >
              <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center">
                <Package className="w-12 h-12 text-muted-foreground/50" />
              </div>
              <div className="space-y-1">
                <h2 className="text-xl font-semibold font-display text-foreground">
                  No orders yet
                </h2>
                <p className="text-muted-foreground max-w-xs text-sm">
                  Start exploring premium restaurants and place your first
                  order.
                </p>
              </div>
              <Button
                onClick={() => navigate("/")}
                className="gradient-accent text-white border-0 gap-2"
                data-ocid="orders.browse_button"
              >
                <UtensilsCrossed className="w-4 h-4" />
                Browse Restaurants
              </Button>
            </div>
          )}

          {/* Order list */}
          {!isLoading && sorted.length > 0 && (
            <div className="space-y-4" data-ocid="orders.list">
              {sorted.map((order, idx) => {
                const config = STATUS_CONFIG[order.status] ?? {
                  label: order.status,
                  className: "bg-muted text-muted-foreground border-border",
                };
                const isExpanded = expandedId === order.id;

                return (
                  <div
                    key={order.id}
                    className="bg-card rounded-xl shadow-subtle border border-border overflow-hidden transition-smooth hover:shadow-elevated"
                    data-ocid={`orders.item.${idx + 1}`}
                  >
                    {/* Card header — always visible */}
                    <button
                      type="button"
                      className="w-full text-left p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
                      onClick={() => toggleExpand(order.id)}
                      aria-expanded={isExpanded}
                      data-ocid={`orders.item_toggle.${idx + 1}`}
                    >
                      <div className="flex items-start gap-4">
                        {/* Icon */}
                        <div className="w-11 h-11 rounded-xl gradient-navy flex items-center justify-center flex-shrink-0 mt-0.5">
                          <UtensilsCrossed className="w-5 h-5 text-primary-foreground/80" />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-3 flex-wrap">
                            <div className="min-w-0">
                              <p className="font-semibold text-foreground text-sm font-display truncate">
                                Order #{order.id.slice(0, 10).toUpperCase()}
                              </p>
                              <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                                <Clock className="w-3.5 h-3.5" />
                                <span>{formatDate(order.created_at)}</span>
                                <span>·</span>
                                <span>{formatTime(order.created_at)}</span>
                              </div>
                              <p className="text-xs text-muted-foreground mt-1.5 truncate pr-4">
                                {buildItemSummary(order.items)}
                              </p>
                            </div>
                            <div className="flex flex-col items-end gap-2 flex-shrink-0">
                              <p className="font-bold text-accent text-lg leading-none">
                                ${order.total.toFixed(2)}
                              </p>
                              <Badge
                                variant="outline"
                                className={`text-xs font-medium border ${config.className}`}
                              >
                                {config.label}
                              </Badge>
                            </div>
                          </div>
                        </div>

                        {/* Chevron */}
                        <div className="flex-shrink-0 text-muted-foreground mt-1">
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </div>
                      </div>
                    </button>

                    {/* Expanded detail */}
                    {isExpanded && (
                      <div
                        className="border-t border-border bg-muted/20 px-6 py-5 space-y-5"
                        data-ocid={`orders.item_detail.${idx + 1}`}
                      >
                        {/* Items breakdown */}
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">
                            Items
                          </p>
                          <div className="space-y-2">
                            {order.items.map((item) => (
                              <div
                                key={item.item_id}
                                className="flex items-center justify-between text-sm"
                              >
                                <span className="flex items-center gap-2 min-w-0 text-foreground">
                                  <span className="w-5 h-5 rounded-full bg-accent/10 text-accent text-xs font-bold flex items-center justify-center flex-shrink-0">
                                    {Number(item.quantity)}
                                  </span>
                                  <span className="truncate">{item.name}</span>
                                </span>
                                <span className="font-medium text-foreground flex-shrink-0 ml-4">
                                  $
                                  {(item.price * Number(item.quantity)).toFixed(
                                    2,
                                  )}
                                </span>
                              </div>
                            ))}
                          </div>
                          <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                            <span className="text-sm font-semibold text-foreground">
                              Order Total
                            </span>
                            <span className="font-bold text-accent">
                              ${order.total.toFixed(2)}
                            </span>
                          </div>
                        </div>

                        {/* Payment & delivery info */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {order.stripe_payment_id && (
                            <div className="flex items-start gap-3 p-3 rounded-lg bg-card border border-border">
                              <CreditCard className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                                  Payment ID
                                </p>
                                <p className="text-xs font-mono text-foreground truncate mt-0.5">
                                  {order.stripe_payment_id}
                                </p>
                              </div>
                            </div>
                          )}
                          <div className="flex items-start gap-3 p-3 rounded-lg bg-card border border-border">
                            <MapPin className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                                Delivery Address
                              </p>
                              <p className="text-xs text-foreground mt-0.5">
                                Your registered address
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
