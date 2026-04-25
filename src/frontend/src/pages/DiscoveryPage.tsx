import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Clock, Search, Star, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import type { RestaurantView } from "../backend.d.ts";
import { Layout } from "../components/Layout";
import { useGetRestaurants } from "../hooks/use-backend";

// ── Constants ──────────────────────────────────────────────────────────────────

const CATEGORIES = [
  "All",
  "Pizza",
  "Sushi",
  "Burgers",
  "Chinese",
  "Indian",
  "Desserts",
  "Mexican",
] as const;

type Category = (typeof CATEGORIES)[number];

const SKELETON_KEYS = ["a", "b", "c", "d", "e", "f"] as const;

// ── Restaurant Card ────────────────────────────────────────────────────────────

function RestaurantCard({
  restaurant,
  index,
}: {
  restaurant: RestaurantView;
  index: number;
}) {
  const navigate = useNavigate();
  const deliveryMins = Number(restaurant.delivery_time_mins);
  const deliveryLabel =
    deliveryMins > 0 ? `${deliveryMins}–${deliveryMins + 5} min` : "30–40 min";

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.06, 0.42) }}
      onClick={() => navigate(`/restaurant/${restaurant.id}`)}
      className="card-hover-lift bg-card rounded-xl shadow-subtle border border-border overflow-hidden text-left w-full"
      data-ocid={`discovery.restaurant_card.${index + 1}`}
    >
      {/* Hero image */}
      <div className="aspect-video relative overflow-hidden bg-muted">
        {restaurant.image_url ? (
          <img
            src={restaurant.image_url}
            alt={restaurant.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full gradient-navy flex items-center justify-center">
            <span className="text-4xl">🍽️</span>
          </div>
        )}
        {/* Rating badge */}
        <div className="absolute top-3 right-3 bg-card/95 backdrop-blur-sm rounded-full px-2.5 py-1 flex items-center gap-1 shadow-subtle">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-xs font-semibold text-foreground">
            {restaurant.rating > 0 ? restaurant.rating.toFixed(1) : "New"}
          </span>
        </div>
      </div>

      {/* Card body */}
      <div className="p-4 space-y-2">
        <h3 className="font-display font-semibold text-foreground text-base leading-tight truncate">
          {restaurant.name}
        </h3>

        <Badge
          variant="secondary"
          className="text-xs font-medium rounded-full px-2.5 py-0.5"
        >
          {restaurant.cuisine_type}
        </Badge>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs font-medium text-accent">
              {deliveryLabel}
            </span>
          </div>
          <span className="text-xs text-muted-foreground">
            Min. ${restaurant.min_order}
          </span>
        </div>
      </div>
    </motion.button>
  );
}

function RestaurantCardSkeleton({ id }: { id: string }) {
  return (
    <div
      key={id}
      className="bg-card rounded-xl shadow-subtle border border-border overflow-hidden"
    >
      <Skeleton className="aspect-video w-full rounded-none" />
      <div className="p-4 space-y-2.5">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/3 rounded-full" />
        <div className="flex justify-between pt-1">
          <Skeleton className="h-3.5 w-20" />
          <Skeleton className="h-3.5 w-16" />
        </div>
      </div>
    </div>
  );
}

// ── Featured Section ───────────────────────────────────────────────────────────

function FeaturedSection({ restaurants }: { restaurants: RestaurantView[] }) {
  const featured = restaurants.slice(0, 3);
  if (featured.length === 0) return null;

  return (
    <section
      className="py-8 border-b border-border"
      data-ocid="discovery.featured_section"
    >
      <div className="flex items-center gap-2 mb-5">
        <TrendingUp className="w-5 h-5 text-accent" />
        <h2 className="font-display font-semibold text-foreground text-lg">
          Featured Restaurants
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {featured.map((r, i) => (
          <RestaurantCard key={r.id} restaurant={r} index={i} />
        ))}
      </div>
    </section>
  );
}

// ── Discovery Page ─────────────────────────────────────────────────────────────

export default function DiscoveryPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [searchParams] = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";

  const [searchInput, setSearchInput] = useState(urlQuery);
  const [debouncedSearch, setDebouncedSearch] = useState(urlQuery);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync search state when URL query param changes (e.g. from Header search)
  useEffect(() => {
    setSearchInput(urlQuery);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setDebouncedSearch(urlQuery), 0);
  }, [urlQuery]);

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      setSearchInput(val);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setDebouncedSearch(val), 300);
    },
    [],
  );

  const cuisineFilter = selectedCategory === "All" ? null : selectedCategory;

  const { data: page, isLoading } = useGetRestaurants(cuisineFilter);
  const allRestaurants = page?.items ?? [];

  // Client-side search (on name + cuisine)
  const filtered = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    if (!q) return allRestaurants;
    return allRestaurants.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.cuisine_type.toLowerCase().includes(q),
    );
  }, [allRestaurants, debouncedSearch]);

  const approvedRestaurants = filtered.filter((r) => r.is_approved);
  // Main grid: skip first 3 (shown in Featured) when not searching
  const mainGrid = debouncedSearch
    ? approvedRestaurants
    : approvedRestaurants.slice(3);

  return (
    <Layout>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden min-h-[340px] flex items-center"
        data-ocid="discovery.hero_section"
      >
        {/* Background image + overlay */}
        <div className="absolute inset-0">
          <img
            src="/assets/generated/discovery-hero.dim_1400x500.jpg"
            alt="Premium food dishes"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/80" />
        </div>

        {/* Content */}
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-accent font-semibold text-xs uppercase tracking-[0.18em] mb-4"
          >
            Premium Dining · Delivered Fast
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-bold text-white text-4xl sm:text-5xl lg:text-[3.5rem] leading-tight text-balance mb-5"
          >
            Discover your next
            <br />
            <span className="text-accent">great meal</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/65 text-base sm:text-lg mb-8 max-w-md mx-auto"
          >
            Explore top-rated restaurants curated for every craving.
          </motion.p>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="relative max-w-lg mx-auto"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
            <Input
              value={searchInput}
              onChange={handleSearchChange}
              placeholder="Search by restaurant name or cuisine..."
              className="pl-12 h-12 text-base bg-card/95 backdrop-blur-sm border-transparent shadow-elevated rounded-xl text-foreground placeholder:text-muted-foreground focus-visible:ring-accent"
              data-ocid="discovery.search_input"
            />
          </motion.div>
        </div>
      </section>

      {/* ── Body ─────────────────────────────────────────────────────────── */}
      <div className="bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
          {/* Category chips */}
          <section
            className="flex flex-wrap gap-2 mb-8"
            aria-label="Cuisine categories"
            data-ocid="discovery.category_filters"
          >
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  data-ocid={`discovery.category.${cat.toLowerCase()}`}
                  className={[
                    "px-4 py-1.5 rounded-full text-sm font-medium border transition-smooth",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1",
                    isActive
                      ? "gradient-accent text-white border-transparent shadow-subtle"
                      : "bg-card text-foreground border-primary/20 hover:border-accent/50 hover:text-accent",
                  ].join(" ")}
                >
                  {cat}
                </button>
              );
            })}
          </section>

          {/* Featured section — only when no active search */}
          {!debouncedSearch && !isLoading && (
            <FeaturedSection restaurants={approvedRestaurants} />
          )}

          {/* Section title */}
          <div className="flex items-center justify-between mt-8 mb-5">
            <h2 className="font-display font-semibold text-foreground text-lg">
              {debouncedSearch
                ? `Results for "${debouncedSearch}"`
                : selectedCategory === "All"
                  ? "All Restaurants"
                  : `${selectedCategory} Restaurants`}
            </h2>
            {!isLoading && (
              <span className="text-sm text-muted-foreground">
                {approvedRestaurants.length}{" "}
                {approvedRestaurants.length === 1 ? "place" : "places"}
              </span>
            )}
          </div>

          {/* Grid */}
          {isLoading ? (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              data-ocid="discovery.loading_state"
            >
              {SKELETON_KEYS.map((k) => (
                <RestaurantCardSkeleton key={k} id={k} />
              ))}
            </div>
          ) : mainGrid.length > 0 ? (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              data-ocid="discovery.restaurant_list"
            >
              {mainGrid.map((r, i) => (
                <RestaurantCard key={r.id} restaurant={r} index={i} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center justify-center py-24 text-center"
              data-ocid="discovery.empty_state"
            >
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4 text-3xl shadow-subtle">
                🍽️
              </div>
              <h3 className="font-display font-semibold text-foreground text-xl mb-2">
                No restaurants found
              </h3>
              <p className="text-muted-foreground text-sm max-w-xs mb-6">
                {debouncedSearch
                  ? `No results for "${debouncedSearch}". Try a different term.`
                  : "No restaurants available in this category yet. Check back soon!"}
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchInput("");
                  setDebouncedSearch("");
                  setSelectedCategory("All");
                }}
                data-ocid="discovery.reset_filters_button"
              >
                Show all restaurants
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </Layout>
  );
}
