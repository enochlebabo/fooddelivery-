import { a as useNavigate, g as useLocation, e as useAuth, r as reactExports, j as jsxRuntimeExports } from "./index-DZmC5jp6.js";
import { c as createLucideIcon, h as useGetCurrentUser, U as UtensilsCrossed, B as Button } from "./use-backend-CUN1YRPA.js";
import { S as Star } from "./star-NLhY6I7L.js";
import { S as Shield } from "./shield-BgoPihko.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
const FEATURES = [
  { icon: Star, label: "Curated premium restaurant partners" },
  { icon: Zap, label: "Lightning-fast doorstep delivery" },
  { icon: Shield, label: "Decentralized identity — zero data leaks" }
];
function LoginPage() {
  var _a, _b;
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, isLoading, login, loginStatus } = useAuth();
  const { data: userProfile, isLoading: loadingProfile } = useGetCurrentUser();
  const from = ((_b = (_a = location.state) == null ? void 0 : _a.from) == null ? void 0 : _b.pathname) ?? "/";
  reactExports.useEffect(() => {
    if (!isAuthenticated || isLoading || loadingProfile) return;
    if (!userProfile) {
      navigate("/onboarding", { replace: true });
    } else {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, isLoading, loadingProfile, userProfile, from, navigate]);
  const isInitializing = loginStatus === "initializing" || isLoading;
  const isLoggingIn = loginStatus === "logging-in";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex", "data-ocid": "login.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden lg:flex lg:w-[55%] gradient-navy flex-col justify-between p-14 relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "aria-hidden": "true",
          className: "absolute -top-40 -right-40 w-[28rem] h-[28rem] rounded-full",
          style: {
            background: "radial-gradient(circle, oklch(0.47 0.19 255 / 0.18) 0%, transparent 70%)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "aria-hidden": "true",
          className: "absolute bottom-[-5rem] -left-28 w-80 h-80 rounded-full",
          style: {
            background: "radial-gradient(circle, oklch(0.47 0.19 255 / 0.12) 0%, transparent 70%)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 relative z-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-accent flex items-center justify-center shadow-navy", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UtensilsCrossed, { className: "w-5 h-5 text-white" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-xl font-bold text-primary-foreground tracking-tight", children: [
          "MealMesh ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "Pro" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 space-y-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/30 bg-accent/10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-accent animate-pulse" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent text-xs font-semibold tracking-wide uppercase", children: "Premium Food Delivery" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-5xl xl:text-6xl font-display font-bold text-primary-foreground leading-[1.05] text-balance", children: [
            "Dining elevated",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "to a new standard" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/65 text-lg leading-relaxed max-w-md", children: "Discover exceptional restaurants, track orders in real‑time, and experience luxury convenience like never before." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: FEATURES.map(({ icon: Icon, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-accent/15 border border-accent/20 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary-foreground/75 text-sm font-medium", children: label })
        ] }, label)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-primary-foreground/35 text-xs relative z-10", children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " MealMesh Pro. All rights reserved."
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex items-center justify-center p-6 bg-background relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "aria-hidden": "true",
          className: "absolute inset-0 pointer-events-none",
          style: {
            backgroundImage: "radial-gradient(circle at 80% 20%, oklch(0.47 0.19 255 / 0.04) 0%, transparent 60%)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-[26rem] relative z-10 space-y-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:hidden flex items-center gap-3 justify-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-accent flex items-center justify-center shadow-navy", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UtensilsCrossed, { className: "w-5 h-5 text-white" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-xl font-bold text-foreground tracking-tight", children: [
            "MealMesh ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "Pro" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl shadow-elevated border border-border overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 gradient-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-8 space-y-7", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: "/assets/generated/mealmesh-logo-icon.dim_120x120.png",
                  alt: "MealMesh Pro",
                  className: "w-16 h-16 rounded-2xl object-cover shadow-navy"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-accent border-2 border-card flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-white" }) })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-display font-bold text-foreground tracking-tight", children: "Welcome Back" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: "Sign in to access exclusive restaurants and premium delivery." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium px-1", children: "Secure Login" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  className: "w-full h-12 text-base font-semibold gradient-accent text-white rounded-xl shadow-navy transition-smooth hover:opacity-90 active:scale-[0.98]",
                  onClick: () => login(),
                  disabled: isInitializing || isLoggingIn,
                  "data-ocid": "login.ii_button",
                  children: isLoggingIn ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "svg",
                      {
                        className: "animate-spin w-4 h-4",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        "aria-hidden": "true",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "circle",
                            {
                              className: "opacity-25",
                              cx: "12",
                              cy: "12",
                              r: "10",
                              stroke: "currentColor",
                              strokeWidth: "4"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "path",
                            {
                              className: "opacity-75",
                              fill: "currentColor",
                              d: "M4 12a8 8 0 018-8v8H4z"
                            }
                          )
                        ]
                      }
                    ),
                    "Connecting…"
                  ] }) : "Continue with Internet Identity"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground leading-relaxed px-2", children: "New here? Your account will be created automatically after sign‑in." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-1 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3.5 h-3.5 text-accent flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "No passwords. No tracking. Powered by the Internet Computer." })
            ] }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground", children: "By continuing you agree to our Terms of Service and Privacy Policy." })
      ] })
    ] })
  ] });
}
export {
  LoginPage as default
};
