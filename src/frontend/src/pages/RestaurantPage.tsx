import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowLeft,
  Clock,
  Minus,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Star,
  Utensils,
  Wallet,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import type { MenuItemView } from "../backend";
import { Layout } from "../components/Layout";
import { useGetMenuItems, useGetRestaurant } from "../hooks/use-backend";
import { useCartStore } from "../store/cart";

// ─── Category tabs ────────────────────────────────────────────────────────────

const CATEGORY_ICONS: Record<string, string> = {
  Starters: "🥗",
  Mains: "🍽️",
  Desserts: "🍮",
  Drinks: "🥤",
  Sides: "🍟",
  All: "✨",
};

function categoryIcon(cat: string) {
  return CATEGORY_ICONS[cat] ?? "🍴";
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function RestaurantSkeleton() {
  return (
    <Layout>
      <div data-ocid="restaurant.loading_state">
        {/* Banner skeleton */}
        <Skeleton className="h-72 md:h-96 w-full rounded-none" />

        {/* Info bar skeleton */}
        <div className="bg-card border-b border-border">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex gap-6">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-5 w-32" />
          </div>
        </div>

        {/* Category tabs skeleton */}
        <div className="bg-card border-b border-border sticky top-0 z-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex gap-3">
            {["a", "b", "c", "d"].map((k) => (
              <Skeleton key={k} className="h-9 w-24 rounded-full" />
            ))}
          </div>
        </div>

        {/* Menu grid skeleton */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {["a", "b", "c", "d", "e", "f"].map((k) => (
              <div
                key={k}
                className="flex gap-4 p-4 rounded-xl bg-card border border-border"
              >
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-5 w-40" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <div className="flex justify-between items-center pt-2">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-8 w-20 rounded-full" />
                  </div>
                </div>
                <Skeleton className="w-24 h-24 rounded-xl flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}

// ─── Quantity Selector ────────────────────────────────────────────────────────

function QuantitySelector({
  count,
  onAdd,
  onDecrement,
  ocidIndex,
}: {
  count: number;
  onAdd: () => void;
  onDecrement: () => void;
  ocidIndex: number;
}) {
  return (
    <div className="flex items-center gap-1 bg-secondary rounded-full p-0.5">
      <button
        type="button"
        onClick={onDecrement}
        className="w-7 h-7 rounded-full bg-card border border-border flex items-center justify-center hover:bg-muted transition-colors shadow-subtle"
        data-ocid={`restaurant.decrement_button.${ocidIndex}`}
        aria-label="Remove one"
      >
        <Minus className="w-3 h-3 text-foreground" />
      </button>
      <span className="w-7 text-center text-sm font-semibold text-foreground tabular-nums">
        {count}
      </span>
      <button
        type="button"
        onClick={onAdd}
        className="w-7 h-7 rounded-full gradient-accent flex items-center justify-center hover:opacity-90 transition-opacity shadow-subtle"
        data-ocid={`restaurant.add_item_button.${ocidIndex}`}
        aria-label="Add one more"
      >
        <Plus className="w-3 h-3 text-white" />
      </button>
    </div>
  );
}

// ─── Menu Item Card ───────────────────────────────────────────────────────────

function MenuItemCard({
  item,
  index,
  count,
  onAdd,
  onDecrement,
}: {
  item: MenuItemView;
  index: number;
  count: number;
  onAdd: (item: MenuItemView) => void;
  onDecrement: (itemId: string) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={`flex gap-4 p-4 rounded-xl bg-card shadow-subtle border border-border transition-smooth hover:shadow-elevated group ${
        !item.is_available ? "opacity-55" : ""
      }`}
      data-ocid={`restaurant.menu_item.${index + 1}`}
    >
      {/* Text content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <h3 className="font-semibold text-foreground text-sm leading-snug">
          {item.name}
        </h3>
        <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
          {item.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-3">
          <span className="font-bold text-accent text-base">
            ${item.price.toFixed(2)}
          </span>

          {item.is_available ? (
            count > 0 ? (
              <QuantitySelector
                count={count}
                onAdd={() => onAdd(item)}
                onDecrement={() => onDecrement(item.id)}
                ocidIndex={index + 1}
              />
            ) : (
              <button
                type="button"
                onClick={() => onAdd(item)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-full gradient-accent text-white text-xs font-semibold hover:opacity-90 transition-opacity shadow-subtle"
                data-ocid={`restaurant.add_item_button.${index + 1}`}
              >
                <Plus className="w-3.5 h-3.5" />
                Add
              </button>
            )
          ) : (
            <Badge variant="secondary" className="text-xs font-medium">
              Unavailable
            </Badge>
          )}
        </div>
      </div>

      {/* Image */}
      <div className="w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-muted">
        {item.image_url ? (
          <img
            src={item.image_url}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-2xl">
            <Utensils className="w-8 h-8 text-muted-foreground/40" />
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ─── Cross-restaurant Modal ───────────────────────────────────────────────────

function CrossRestaurantModal({
  open,
  currentRestaurantName,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  currentRestaurantName: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <AlertDialog open={open}>
      <AlertDialogContent data-ocid="restaurant.cross_restaurant.dialog">
        <AlertDialogHeader>
          <AlertDialogTitle className="font-display">
            Start a new cart?
          </AlertDialogTitle>
          <AlertDialogDescription>
            You have items from{" "}
            <span className="font-semibold text-foreground">
              {currentRestaurantName}
            </span>{" "}
            in your cart. Adding this item will clear your current cart and
            start a new one.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            onClick={onCancel}
            data-ocid="restaurant.cross_restaurant.cancel_button"
          >
            Keep current cart
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="gradient-accent text-white border-0 hover:opacity-90"
            data-ocid="restaurant.cross_restaurant.confirm_button"
          >
            Start new cart
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function RestaurantPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: restaurant, isLoading: loadingRestaurant } = useGetRestaurant(
    id ?? "",
  );
  const { data: menuItems = [], isLoading: loadingMenu } = useGetMenuItems(
    id ?? "",
  );

  const {
    addItem,
    clearCart,
    updateQuantity,
    items,
    restaurantId,
    restaurantName,
    openCart,
  } = useCartStore();

  const [activeCategory, setActiveCategory] = useState("All");
  const [pendingItem, setPendingItem] = useState<MenuItemView | null>(null);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const tabsRef = useRef<HTMLDivElement>(null);

  // Build ordered categories from actual menu data
  const PREFERRED_ORDER = ["Starters", "Mains", "Desserts", "Drinks", "Sides"];
  const rawCategories = Array.from(new Set(menuItems.map((m) => m.category)));
  const sortedCategories = [
    ...PREFERRED_ORDER.filter((c) => rawCategories.includes(c)),
    ...rawCategories.filter((c) => !PREFERRED_ORDER.includes(c)),
  ];
  const categories = ["All", ...sortedCategories];

  // Scroll active tab into view
  useEffect(() => {
    if (tabsRef.current) {
      const activeEl = tabsRef.current.querySelector(
        `[data-cat="${activeCategory}"]`,
      );
      activeEl?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeCategory]);

  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((m) => m.category === activeCategory);

  const getItemCount = (itemId: string) =>
    items.find((i) => i.itemId === itemId)?.quantity ?? 0;

  const cartCount = items.reduce((s, i) => s + i.quantity, 0);

  function handleAdd(item: MenuItemView) {
    // Different restaurant in cart → show modal
    if (restaurantId && restaurantId !== id) {
      setPendingItem(item);
      return;
    }
    commitAdd(item);
  }

  function commitAdd(item: MenuItemView) {
    addItem({
      restaurantId: id ?? "",
      itemId: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
      imageUrl: item.image_url,
      restaurantName: restaurant?.name ?? "",
    });
    toast.success(`${item.name} added to cart`, {
      duration: 2000,
      icon: "🛒",
    });
  }

  function handleConfirmNewCart() {
    if (!pendingItem) return;
    clearCart();
    commitAdd(pendingItem);
    setPendingItem(null);
  }

  function handleDecrement(itemId: string) {
    const cur = items.find((i) => i.itemId === itemId);
    if (!cur) return;
    updateQuantity(itemId, cur.quantity - 1);
  }

  function handleCategoryClick(cat: string) {
    setActiveCategory(cat);
    if (cat === "All") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const ref = sectionRefs.current[cat];
    if (ref) {
      const offset = 80; // sticky header height
      const top = ref.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }

  // ── Loading ────────────────────────────────────────────────────────────────
  if (loadingRestaurant) return <RestaurantSkeleton />;

  // ── Not found ─────────────────────────────────────────────────────────────
  if (!restaurant) {
    return (
      <Layout>
        <div
          className="flex flex-col items-center justify-center py-40 gap-6"
          data-ocid="restaurant.error_state"
        >
          <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center">
            <Utensils className="w-10 h-10 text-muted-foreground/40" />
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-display font-bold text-foreground mb-2">
              Restaurant not found
            </h2>
            <p className="text-muted-foreground text-sm">
              This restaurant may have moved or been removed.
            </p>
          </div>
          <Button
            onClick={() => navigate("/")}
            className="gradient-accent text-white border-0 hover:opacity-90"
            data-ocid="restaurant.back_to_discovery_button"
          >
            Back to Discovery
          </Button>
        </div>
      </Layout>
    );
  }

  // ── Cross-restaurant modal's display name ─────────────────────────────────
  const cartRestaurantName = restaurantName ?? "another restaurant";

  return (
    <Layout>
      {/* ── Hero Banner ──────────────────────────────────────────────────── */}
      <div
        className="relative h-72 md:h-96 bg-primary overflow-hidden"
        data-ocid="restaurant.hero_banner"
      >
        {restaurant.image_url ? (
          <img
            src={restaurant.image_url}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center gradient-navy">
            <Utensils className="w-20 h-20 text-white/20" />
          </div>
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />

        {/* Back button */}
        <button
          type="button"
          onClick={() => navigate("/")}
          className="absolute top-4 left-4 flex items-center gap-2 px-3 py-2 rounded-full bg-card/90 backdrop-blur-sm hover:bg-card transition-colors shadow-subtle text-sm font-medium text-foreground"
          data-ocid="restaurant.back_button"
          aria-label="Back to discovery"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Back</span>
        </button>

        {/* Restaurant info overlay */}
        <div className="absolute bottom-6 left-4 right-4 sm:left-8 sm:right-8">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <Badge className="gradient-accent text-white border-0 text-xs font-semibold px-2.5 py-0.5">
                  {restaurant.cuisine_type}
                </Badge>
              </div>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">
                {restaurant.name}
              </h1>
            </div>

            {/* Rating pill */}
            <div className="flex-shrink-0 flex items-center gap-1.5 bg-card/90 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-subtle">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-bold text-foreground text-sm">
                {restaurant.rating.toFixed(1)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Info Bar ─────────────────────────────────────────────────────── */}
      <div
        className="bg-card border-b border-border shadow-subtle"
        data-ocid="restaurant.info_bar"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-6 overflow-x-auto">
          <div className="flex items-center gap-2 text-sm text-foreground flex-shrink-0">
            <div className="w-7 h-7 rounded-full bg-accent/10 flex items-center justify-center">
              <Star className="w-3.5 h-3.5 text-accent" />
            </div>
            <span className="font-semibold">
              {restaurant.rating.toFixed(1)}
            </span>
            <span className="text-muted-foreground">rating</span>
          </div>

          <div className="w-px h-4 bg-border flex-shrink-0" />

          <div className="flex items-center gap-2 text-sm text-foreground flex-shrink-0">
            <div className="w-7 h-7 rounded-full bg-accent/10 flex items-center justify-center">
              <Clock className="w-3.5 h-3.5 text-accent" />
            </div>
            <span className="font-semibold">
              {Number(restaurant.delivery_time_mins)} min
            </span>
            <span className="text-muted-foreground">delivery</span>
          </div>

          <div className="w-px h-4 bg-border flex-shrink-0" />

          <div className="flex items-center gap-2 text-sm text-foreground flex-shrink-0">
            <div className="w-7 h-7 rounded-full bg-accent/10 flex items-center justify-center">
              <Wallet className="w-3.5 h-3.5 text-accent" />
            </div>
            <span className="font-semibold">${restaurant.min_order}</span>
            <span className="text-muted-foreground">minimum order</span>
          </div>

          {restaurant.description && (
            <>
              <div className="w-px h-4 bg-border flex-shrink-0" />
              <p className="text-sm text-muted-foreground truncate">
                {restaurant.description}
              </p>
            </>
          )}
        </div>
      </div>

      {/* ── Category Tabs (sticky) ────────────────────────────────────────── */}
      <div
        className="sticky top-0 z-20 bg-card border-b border-border shadow-subtle"
        data-ocid="restaurant.category_tabs"
      >
        <div
          ref={tabsRef}
          className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-1 overflow-x-auto scrollbar-hide py-2"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              data-cat={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-smooth ${
                activeCategory === cat
                  ? "gradient-accent text-white shadow-subtle"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
              data-ocid={`restaurant.category_tab.${cat.toLowerCase().replace(/\s+/g, "_")}`}
            >
              <span>{categoryIcon(cat)}</span>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ── Menu Content ─────────────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-28">
        {loadingMenu ? (
          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
            data-ocid="restaurant.menu_loading_state"
          >
            {["a", "b", "c", "d"].map((k) => (
              <div
                key={k}
                className="flex gap-4 p-4 rounded-xl bg-card border border-border"
              >
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-5 w-36" />
                  <Skeleton className="h-3.5 w-full" />
                  <Skeleton className="h-3.5 w-4/5" />
                  <div className="flex justify-between pt-2">
                    <Skeleton className="h-6 w-14" />
                    <Skeleton className="h-8 w-20 rounded-full" />
                  </div>
                </div>
                <Skeleton className="w-24 h-24 rounded-xl flex-shrink-0" />
              </div>
            ))}
          </div>
        ) : activeCategory === "All" ? (
          // Grouped by category
          <div className="space-y-10">
            {sortedCategories.length === 0 ? (
              <div
                className="flex flex-col items-center py-20 gap-4"
                data-ocid="restaurant.menu_empty_state"
              >
                <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
                  <ShoppingBag className="w-8 h-8 text-muted-foreground/40" />
                </div>
                <p className="text-muted-foreground font-medium">
                  No menu items available
                </p>
              </div>
            ) : (
              sortedCategories.map((cat) => {
                const catItems = menuItems.filter((m) => m.category === cat);
                if (catItems.length === 0) return null;
                return (
                  <div
                    key={cat}
                    ref={(el) => {
                      sectionRefs.current[cat] = el;
                    }}
                    data-ocid={`restaurant.menu_section.${cat.toLowerCase().replace(/\s+/g, "_")}`}
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-xl">{categoryIcon(cat)}</span>
                      <h2 className="font-display text-lg font-bold text-foreground">
                        {cat}
                      </h2>
                      <span className="text-xs text-muted-foreground bg-muted rounded-full px-2 py-0.5 ml-1">
                        {catItems.length}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {catItems.map((item, idx) => (
                        <MenuItemCard
                          key={item.id}
                          item={item}
                          index={idx}
                          count={getItemCount(item.id)}
                          onAdd={handleAdd}
                          onDecrement={handleDecrement}
                        />
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        ) : filteredItems.length === 0 ? (
          <div
            className="flex flex-col items-center py-20 gap-4"
            data-ocid="restaurant.menu_empty_state"
          >
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center text-3xl">
              {categoryIcon(activeCategory)}
            </div>
            <p className="text-muted-foreground font-medium">
              No items in {activeCategory}
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className="text-sm text-accent hover:underline font-medium"
              data-ocid="restaurant.show_all_button"
            >
              View all items
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredItems.map((item, idx) => (
              <MenuItemCard
                key={item.id}
                item={item}
                index={idx}
                count={getItemCount(item.id)}
                onAdd={handleAdd}
                onDecrement={handleDecrement}
              />
            ))}
          </div>
        )}
      </div>

      {/* ── Floating Cart CTA ─────────────────────────────────────────────── */}
      {cartCount > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
          >
            <Button
              onClick={openCart}
              className="gradient-accent text-white border-0 hover:opacity-90 shadow-navy px-8 py-6 text-base font-semibold rounded-full min-w-[200px]"
              data-ocid="restaurant.view_cart_button"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              View Cart
              <span className="ml-2 bg-white/20 rounded-full px-2 py-0.5 text-sm font-bold">
                {cartCount}
              </span>
            </Button>
          </motion.div>
        </div>
      )}

      {/* ── Cross-restaurant Warning Modal ────────────────────────────────── */}
      <CrossRestaurantModal
        open={pendingItem !== null}
        currentRestaurantName={cartRestaurantName}
        onConfirm={handleConfirmNewCart}
        onCancel={() => setPendingItem(null)}
      />
    </Layout>
  );
}
