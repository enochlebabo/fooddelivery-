import { r as reactExports, u as useSearchParams, j as jsxRuntimeExports, S as Skeleton, a as useNavigate } from "./index-DZmC5jp6.js";
import { L as Layout, B as Badge } from "./Layout-6SIRM_zz.js";
import { c as createLucideIcon, u as useGetRestaurants, B as Button } from "./use-backend-CUN1YRPA.js";
import { I as Input } from "./index-84E3WfRQ.js";
import { m as motion } from "./proxy-Dv-aB-Od.js";
import { S as Star } from "./star-NLhY6I7L.js";
import { C as Clock } from "./clock-BFP33u6E.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode);
const CATEGORIES = [
  "All",
  "Pizza",
  "Sushi",
  "Burgers",
  "Chinese",
  "Indian",
  "Desserts",
  "Mexican"
];
const SKELETON_KEYS = ["a", "b", "c", "d", "e", "f"];
function RestaurantCard({
  restaurant,
  index
}) {
  const navigate = useNavigate();
  const deliveryMins = Number(restaurant.delivery_time_mins);
  const deliveryLabel = deliveryMins > 0 ? `${deliveryMins}–${deliveryMins + 5} min` : "30–40 min";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.button,
    {
      type: "button",
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.35, delay: Math.min(index * 0.06, 0.42) },
      onClick: () => navigate(`/restaurant/${restaurant.id}`),
      className: "card-hover-lift bg-card rounded-xl shadow-subtle border border-border overflow-hidden text-left w-full",
      "data-ocid": `discovery.restaurant_card.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "aspect-video relative overflow-hidden bg-muted", children: [
          restaurant.image_url ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: restaurant.image_url,
              alt: restaurant.name,
              className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full gradient-navy flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: "🍽️" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-3 right-3 bg-card/95 backdrop-blur-sm rounded-full px-2.5 py-1 flex items-center gap-1 shadow-subtle", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 fill-amber-400 text-amber-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground", children: restaurant.rating > 0 ? restaurant.rating.toFixed(1) : "New" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base leading-tight truncate", children: restaurant.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "secondary",
              className: "text-xs font-medium rounded-full px-2.5 py-0.5",
              children: restaurant.cuisine_type
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-accent", children: deliveryLabel })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              "Min. $",
              restaurant.min_order
            ] })
          ] })
        ] })
      ]
    }
  );
}
function RestaurantCardSkeleton({ id }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card rounded-xl shadow-subtle border border-border overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-video w-full rounded-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-3/4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-1/3 rounded-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-20" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-16" })
          ] })
        ] })
      ]
    },
    id
  );
}
function FeaturedSection({ restaurants }) {
  const featured = restaurants.slice(0, 3);
  if (featured.length === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      className: "py-8 border-b border-border",
      "data-ocid": "discovery.featured_section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-5 h-5 text-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-lg", children: "Featured Restaurants" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-5", children: featured.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(RestaurantCard, { restaurant: r, index: i }, r.id)) })
      ]
    }
  );
}
function DiscoveryPage() {
  const [selectedCategory, setSelectedCategory] = reactExports.useState("All");
  const [searchParams] = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const [searchInput, setSearchInput] = reactExports.useState(urlQuery);
  const [debouncedSearch, setDebouncedSearch] = reactExports.useState(urlQuery);
  const timerRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    setSearchInput(urlQuery);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setDebouncedSearch(urlQuery), 0);
  }, [urlQuery]);
  const handleSearchChange = reactExports.useCallback(
    (e) => {
      const val = e.target.value;
      setSearchInput(val);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setDebouncedSearch(val), 300);
    },
    []
  );
  const cuisineFilter = selectedCategory === "All" ? null : selectedCategory;
  const { data: page, isLoading } = useGetRestaurants(cuisineFilter);
  const allRestaurants = (page == null ? void 0 : page.items) ?? [];
  const filtered = reactExports.useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    if (!q) return allRestaurants;
    return allRestaurants.filter(
      (r) => r.name.toLowerCase().includes(q) || r.cuisine_type.toLowerCase().includes(q)
    );
  }, [allRestaurants, debouncedSearch]);
  const approvedRestaurants = filtered.filter((r) => r.is_approved);
  const mainGrid = debouncedSearch ? approvedRestaurants : approvedRestaurants.slice(3);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative overflow-hidden min-h-[340px] flex items-center",
        "data-ocid": "discovery.hero_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: "/assets/generated/discovery-hero.dim_1400x500.jpg",
                alt: "Premium food dishes",
                className: "w-full h-full object-cover"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-primary/80" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0, y: -10 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.4 },
                className: "text-accent font-semibold text-xs uppercase tracking-[0.18em] mb-4",
                children: "Premium Dining · Delivered Fast"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.h1,
              {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.5, delay: 0.1 },
                className: "font-display font-bold text-white text-4xl sm:text-5xl lg:text-[3.5rem] leading-tight text-balance mb-5",
                children: [
                  "Discover your next",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "great meal" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { duration: 0.5, delay: 0.2 },
                className: "text-white/65 text-base sm:text-lg mb-8 max-w-md mx-auto",
                children: "Explore top-rated restaurants curated for every craving."
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 14 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.5, delay: 0.28 },
                className: "relative max-w-lg mx-auto",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: searchInput,
                      onChange: handleSearchChange,
                      placeholder: "Search by restaurant name or cuisine...",
                      className: "pl-12 h-12 text-base bg-card/95 backdrop-blur-sm border-transparent shadow-elevated rounded-xl text-foreground placeholder:text-muted-foreground focus-visible:ring-accent",
                      "data-ocid": "discovery.search_input"
                    }
                  )
                ]
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "section",
        {
          className: "flex flex-wrap gap-2 mb-8",
          "aria-label": "Cuisine categories",
          "data-ocid": "discovery.category_filters",
          children: CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setSelectedCategory(cat),
                "data-ocid": `discovery.category.${cat.toLowerCase()}`,
                className: [
                  "px-4 py-1.5 rounded-full text-sm font-medium border transition-smooth",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1",
                  isActive ? "gradient-accent text-white border-transparent shadow-subtle" : "bg-card text-foreground border-primary/20 hover:border-accent/50 hover:text-accent"
                ].join(" "),
                children: cat
              },
              cat
            );
          })
        }
      ),
      !debouncedSearch && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(FeaturedSection, { restaurants: approvedRestaurants }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-8 mb-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-lg", children: debouncedSearch ? `Results for "${debouncedSearch}"` : selectedCategory === "All" ? "All Restaurants" : `${selectedCategory} Restaurants` }),
        !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
          approvedRestaurants.length,
          " ",
          approvedRestaurants.length === 1 ? "place" : "places"
        ] })
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
          "data-ocid": "discovery.loading_state",
          children: SKELETON_KEYS.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(RestaurantCardSkeleton, { id: k }, k))
        }
      ) : mainGrid.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
          "data-ocid": "discovery.restaurant_list",
          children: mainGrid.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(RestaurantCard, { restaurant: r, index: i }, r.id))
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.97 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.3 },
          className: "flex flex-col items-center justify-center py-24 text-center",
          "data-ocid": "discovery.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4 text-3xl shadow-subtle", children: "🍽️" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-xl mb-2", children: "No restaurants found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs mb-6", children: debouncedSearch ? `No results for "${debouncedSearch}". Try a different term.` : "No restaurants available in this category yet. Check back soon!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => {
                  setSearchInput("");
                  setDebouncedSearch("");
                  setSelectedCategory("All");
                },
                "data-ocid": "discovery.reset_filters_button",
                children: "Show all restaurants"
              }
            )
          ]
        }
      )
    ] }) })
  ] });
}
export {
  DiscoveryPage as default
};
