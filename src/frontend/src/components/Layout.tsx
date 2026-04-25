import { UtensilsCrossed } from "lucide-react";
import { Link } from "react-router-dom";
import { CartDrawer } from "./CartDrawer";
import { Header } from "./Header";

interface LayoutProps {
  children: React.ReactNode;
  hideHeader?: boolean;
  hideFooter?: boolean;
}

export function Layout({
  children,
  hideHeader = false,
  hideFooter = false,
}: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {!hideHeader && <Header />}

      <main className="flex-1">{children}</main>

      {!hideFooter && <Footer />}

      <CartDrawer />
    </div>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer className="bg-primary text-primary-foreground/70 border-t border-primary-foreground/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                <UtensilsCrossed className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold text-primary-foreground">
                MealMesh <span className="text-accent">Pro</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Premium food delivery from the finest restaurants in your city.
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-3">
            <h4 className="font-semibold text-primary-foreground text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <nav className="space-y-2">
              <Link
                to="/"
                className="block text-sm hover:text-primary-foreground transition-colors"
                data-ocid="footer.home_link"
              >
                Discover Restaurants
              </Link>
              <Link
                to="/orders"
                className="block text-sm hover:text-primary-foreground transition-colors"
                data-ocid="footer.orders_link"
              >
                Order History
              </Link>
              <Link
                to="/profile"
                className="block text-sm hover:text-primary-foreground transition-colors"
                data-ocid="footer.profile_link"
              >
                My Profile
              </Link>
            </nav>
          </div>

          {/* For restaurants */}
          <div className="space-y-3">
            <h4 className="font-semibold text-primary-foreground text-sm uppercase tracking-wider">
              For Restaurants
            </h4>
            <nav className="space-y-2">
              <Link
                to="/admin"
                className="block text-sm hover:text-primary-foreground transition-colors"
                data-ocid="footer.admin_link"
              >
                Restaurant Dashboard
              </Link>
              <Link
                to="/onboarding"
                className="block text-sm hover:text-primary-foreground transition-colors"
                data-ocid="footer.signup_link"
              >
                Partner with Us
              </Link>
            </nav>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-primary-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/50">
            &copy; {year}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-accent/80 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
          <p className="text-xs text-primary-foreground/40">
            Premium dining, delivered to your door
          </p>
        </div>
      </div>
    </footer>
  );
}
