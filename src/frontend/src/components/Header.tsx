import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  LogOut,
  Menu,
  ShoppingCart,
  User,
  UtensilsCrossed,
} from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../hooks/use-auth";
import { useCartStore } from "../store/cart";

export function Header() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { isAuthenticated, profile, logout } = useAuth();
  const { toggleCart, cartCount } = useCartStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const count = cartCount();

  // Controlled search value mirrors URL query param
  const [searchValue, setSearchValue] = useState(
    () => searchParams.get("q") ?? "",
  );

  function handleSearch(val: string) {
    setSearchValue(val);
    // Debounce-free: navigate on every keystroke — DiscoveryPage reads ?q=
    const params = new URLSearchParams();
    if (val.trim()) params.set("q", val.trim());
    navigate(`/?${params.toString()}`, { replace: true });
  }

  const initials = profile?.name
    ? profile.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "U";

  return (
    <header className="sticky top-0 z-50 bg-primary border-b border-primary/20 shadow-elevated">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16 gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 flex-shrink-0"
            data-ocid="header.logo_link"
          >
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <UtensilsCrossed className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-lg text-primary-foreground hidden sm:block">
              MealMesh <span className="text-accent">Pro</span>
            </span>
          </Link>

          {/* Search */}
          <div className="flex-1 max-w-xl mx-auto hidden md:block">
            <Input
              placeholder="Search restaurants, cuisines..."
              value={searchValue}
              onChange={(e) => handleSearch(e.target.value)}
              className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus-visible:ring-accent"
              data-ocid="header.search_input"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 ml-auto">
            {/* Nav links (desktop) */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link
                to="/"
                className="px-3 py-1.5 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors rounded-md hover:bg-primary-foreground/10"
                data-ocid="header.home_link"
              >
                Discover
              </Link>
              {isAuthenticated && (
                <Link
                  to="/orders"
                  className="px-3 py-1.5 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors rounded-md hover:bg-primary-foreground/10"
                  data-ocid="header.orders_link"
                >
                  Orders
                </Link>
              )}
              {profile?.role === "restaurant_owner" && (
                <Link
                  to="/admin"
                  className="px-3 py-1.5 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors rounded-md hover:bg-primary-foreground/10"
                  data-ocid="header.admin_link"
                >
                  Dashboard
                </Link>
              )}
            </nav>

            {/* Cart button */}
            <button
              type="button"
              onClick={toggleCart}
              className="relative p-2 rounded-full text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
              aria-label="Open cart"
              data-ocid="header.cart_button"
            >
              <ShoppingCart className="w-5 h-5" />
              {count > 0 && (
                <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-accent text-white text-xs rounded-full border-2 border-primary">
                  {count > 9 ? "9+" : count}
                </Badge>
              )}
            </button>

            {/* Auth */}
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="flex items-center gap-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    data-ocid="header.user_menu_button"
                  >
                    <Avatar className="w-8 h-8 border-2 border-accent/50">
                      <AvatarFallback className="bg-accent text-accent-foreground text-xs font-semibold">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-48"
                  data-ocid="header.user_dropdown"
                >
                  {profile && (
                    <div className="px-2 py-1.5">
                      <p className="text-sm font-medium text-foreground truncate">
                        {profile.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {profile.email}
                      </p>
                    </div>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => navigate("/profile")}
                    className="cursor-pointer"
                    data-ocid="header.profile_link"
                  >
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => navigate("/orders")}
                    className="cursor-pointer"
                    data-ocid="header.orders_menu_link"
                  >
                    Orders
                  </DropdownMenuItem>
                  {profile?.role === "restaurant_owner" && (
                    <DropdownMenuItem
                      onClick={() => navigate("/admin")}
                      className="cursor-pointer"
                      data-ocid="header.admin_menu_link"
                    >
                      Restaurant Dashboard
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={logout}
                    className="cursor-pointer text-destructive focus:text-destructive"
                    data-ocid="header.logout_button"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate("/login")}
                  className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                  data-ocid="header.login_button"
                >
                  Log In
                </Button>
                <Button
                  size="sm"
                  onClick={() => navigate("/login")}
                  className="bg-accent hover:bg-accent/90 text-white"
                  data-ocid="header.signup_button"
                >
                  Sign Up
                </Button>
              </div>
            )}

            {/* Mobile menu toggle */}
            <button
              type="button"
              className="lg:hidden p-2 text-primary-foreground/80 hover:text-primary-foreground"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle mobile menu"
              data-ocid="header.mobile_menu_button"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <div className="md:hidden pb-3">
          <Input
            placeholder="Search restaurants, cuisines..."
            value={searchValue}
            onChange={(e) => handleSearch(e.target.value)}
            className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus-visible:ring-accent"
            data-ocid="header.search_input_mobile"
          />
        </div>

        {/* Mobile nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-3 border-t border-primary-foreground/10 pt-3 space-y-1">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm text-primary-foreground/80 hover:text-primary-foreground rounded-md hover:bg-primary-foreground/10"
              data-ocid="header.mobile_home_link"
            >
              Discover
            </Link>
            {isAuthenticated && (
              <Link
                to="/orders"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm text-primary-foreground/80 hover:text-primary-foreground rounded-md hover:bg-primary-foreground/10"
                data-ocid="header.mobile_orders_link"
              >
                Orders
              </Link>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
