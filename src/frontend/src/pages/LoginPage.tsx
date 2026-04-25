import { Button } from "@/components/ui/button";
import { Shield, Star, UtensilsCrossed, Zap } from "lucide-react";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/use-auth";
import { useGetCurrentUser } from "../hooks/use-backend";

const FEATURES = [
  { icon: Star, label: "Curated premium restaurant partners" },
  { icon: Zap, label: "Lightning-fast doorstep delivery" },
  { icon: Shield, label: "Decentralized identity — zero data leaks" },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, isLoading, login, loginStatus } = useAuth();
  const { data: userProfile, isLoading: loadingProfile } = useGetCurrentUser();

  const from =
    (location.state as { from?: { pathname: string } })?.from?.pathname ?? "/";

  useEffect(() => {
    if (!isAuthenticated || isLoading || loadingProfile) return;
    if (!userProfile) {
      navigate("/onboarding", { replace: true });
    } else {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, isLoading, loadingProfile, userProfile, from, navigate]);

  const isInitializing = loginStatus === "initializing" || isLoading;
  const isLoggingIn = loginStatus === "logging-in";

  return (
    <div className="min-h-screen flex" data-ocid="login.page">
      {/* ── Left panel: branding ─────────────────────────────────── */}
      <div className="hidden lg:flex lg:w-[55%] gradient-navy flex-col justify-between p-14 relative overflow-hidden">
        {/* Decorative orbs */}
        <div
          aria-hidden="true"
          className="absolute -top-40 -right-40 w-[28rem] h-[28rem] rounded-full"
          style={{
            background:
              "radial-gradient(circle, oklch(0.47 0.19 255 / 0.18) 0%, transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute bottom-[-5rem] -left-28 w-80 h-80 rounded-full"
          style={{
            background:
              "radial-gradient(circle, oklch(0.47 0.19 255 / 0.12) 0%, transparent 70%)",
          }}
        />

        {/* Logo */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shadow-navy">
            <UtensilsCrossed className="w-5 h-5 text-white" />
          </div>
          <span className="font-display text-xl font-bold text-primary-foreground tracking-tight">
            MealMesh <span className="text-accent">Pro</span>
          </span>
        </div>

        {/* Hero copy */}
        <div className="relative z-10 space-y-10">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/30 bg-accent/10">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-accent text-xs font-semibold tracking-wide uppercase">
                Premium Food Delivery
              </span>
            </div>
            <h1 className="text-5xl xl:text-6xl font-display font-bold text-primary-foreground leading-[1.05] text-balance">
              Dining elevated
              <br />
              <span className="text-accent">to a new standard</span>
            </h1>
            <p className="text-primary-foreground/65 text-lg leading-relaxed max-w-md">
              Discover exceptional restaurants, track orders in real‑time, and
              experience luxury convenience like never before.
            </p>
          </div>

          <div className="space-y-4">
            {FEATURES.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-accent/15 border border-accent/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-accent" />
                </div>
                <span className="text-primary-foreground/75 text-sm font-medium">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-primary-foreground/35 text-xs relative z-10">
          &copy; {new Date().getFullYear()} MealMesh Pro. All rights reserved.
        </p>
      </div>

      {/* ── Right panel: login card ───────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center p-6 bg-background relative">
        {/* Subtle background texture */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 20%, oklch(0.47 0.19 255 / 0.04) 0%, transparent 60%)",
          }}
        />

        <div className="w-full max-w-[26rem] relative z-10 space-y-8">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 justify-center">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shadow-navy">
              <UtensilsCrossed className="w-5 h-5 text-white" />
            </div>
            <span className="font-display text-xl font-bold text-foreground tracking-tight">
              MealMesh <span className="text-accent">Pro</span>
            </span>
          </div>

          {/* Card */}
          <div className="bg-card rounded-2xl shadow-elevated border border-border overflow-hidden">
            {/* Card top accent bar */}
            <div className="h-1 gradient-accent" />

            <div className="p-8 space-y-7">
              {/* Brand icon */}
              <div className="flex justify-center">
                <div className="relative">
                  <img
                    src="/assets/generated/mealmesh-logo-icon.dim_120x120.png"
                    alt="MealMesh Pro"
                    className="w-16 h-16 rounded-2xl object-cover shadow-navy"
                  />
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-accent border-2 border-card flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>
                </div>
              </div>

              <div className="text-center space-y-1.5">
                <h2 className="text-2xl font-display font-bold text-foreground tracking-tight">
                  Welcome Back
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Sign in to access exclusive restaurants and premium delivery.
                </p>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-border" />
                <span className="text-xs text-muted-foreground font-medium px-1">
                  Secure Login
                </span>
                <div className="flex-1 h-px bg-border" />
              </div>

              {/* CTA */}
              <div className="space-y-3">
                <Button
                  className="w-full h-12 text-base font-semibold gradient-accent text-white rounded-xl shadow-navy transition-smooth hover:opacity-90 active:scale-[0.98]"
                  onClick={() => login()}
                  disabled={isInitializing || isLoggingIn}
                  data-ocid="login.ii_button"
                >
                  {isLoggingIn ? (
                    <span className="flex items-center gap-2.5">
                      <svg
                        className="animate-spin w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v8H4z"
                        />
                      </svg>
                      Connecting…
                    </span>
                  ) : (
                    "Continue with Internet Identity"
                  )}
                </Button>

                <p className="text-center text-xs text-muted-foreground leading-relaxed px-2">
                  New here? Your account will be created automatically after
                  sign‑in.
                </p>
              </div>

              {/* Trust badge */}
              <div className="pt-1 border-t border-border">
                <div className="flex items-center gap-2 justify-center">
                  <Shield className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                  <p className="text-xs text-muted-foreground">
                    No passwords. No tracking. Powered by the Internet Computer.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer note */}
          <p className="text-center text-xs text-muted-foreground">
            By continuing you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
