import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Check,
  ChefHat,
  Loader2,
  MapPin,
  MapPinOff,
  User,
  UtensilsCrossed,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { UserRole } from "../backend";
import { useAuth } from "../hooks/use-auth";
import { useRegisterUser } from "../hooks/use-backend";
import type { UserProfile } from "../types";

type Role = "customer" | "restaurant_owner";
type LocationState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "granted"; lat: number; lng: number }
  | { status: "denied" };

interface FieldError {
  name?: string;
  email?: string;
  role?: string;
}

const STEP_LABELS = ["Personal Details", "Role Selection", "Location"];

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-2">
      {[1, 2, 3].slice(0, total).map((stepNum) => (
        <div key={stepNum} className="flex items-center gap-2 flex-1">
          <div
            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
              stepNum < current ? "bg-accent" : "bg-muted"
            }`}
          />
        </div>
      ))}
    </div>
  );
}

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { profile, updateProfile } = useAuth();
  const { mutateAsync: registerUser, isPending } = useRegisterUser();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("customer");
  const [locationState, setLocationState] = useState<LocationState>({
    status: "idle",
  });
  const [errors, setErrors] = useState<FieldError>({});

  // Already registered — redirect away
  useEffect(() => {
    if (profile) navigate("/", { replace: true });
  }, [profile, navigate]);

  // ── Validation ─────────────────────────────────────────────────────
  function validateStep1(): boolean {
    const errs: FieldError = {};
    if (!name.trim() || name.trim().length < 2)
      errs.name = "Full name must be at least 2 characters";
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      errs.email = "Please enter a valid email address";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  // ── Geolocation ────────────────────────────────────────────────────
  const requestLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      setLocationState({ status: "denied" });
      return;
    }
    setLocationState({ status: "loading" });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocationState({
          status: "granted",
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        toast.success("Location captured successfully");
      },
      () => {
        setLocationState({ status: "denied" });
        toast.info("Location skipped — you can update this from your profile.");
      },
      { timeout: 10000 },
    );
  };

  // ── Submit ─────────────────────────────────────────────────────────
  const handleSubmit = async () => {
    const loc =
      locationState.status === "granted"
        ? { lat: locationState.lat, lng: locationState.lng }
        : { lat: 0, lng: 0 };

    try {
      const user = await registerUser({
        name: name.trim(),
        email: email.trim(),
        role:
          role === "customer" ? UserRole.customer : UserRole.restaurant_owner,
        location_lat: loc.lat,
        location_lng: loc.lng,
      });
      const userProfile: UserProfile = {
        name: user.name,
        email: user.email,
        role: user.role === UserRole.customer ? "customer" : "restaurant_owner",
        location_lat: user.location_lat,
        location_lng: user.location_lng,
        principal_id: user.principal_id.toString(),
      };
      updateProfile(userProfile);
      toast.success("Welcome to MealMesh Pro! 🎉");
      navigate(role === "restaurant_owner" ? "/admin" : "/", { replace: true });
    } catch {
      toast.error("Registration failed. Please try again.");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, oklch(0.10 0.04 265) 0%, oklch(0.13 0.07 265) 50%, oklch(0.10 0.04 265) 100%)",
      }}
      data-ocid="onboarding.page"
    >
      {/* Decorative orbs */}
      <div
        aria-hidden="true"
        className="absolute top-[-8rem] left-[-8rem] w-80 h-80 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.47 0.19 255 / 0.12) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[-6rem] right-[-6rem] w-72 h-72 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.47 0.19 255 / 0.10) 0%, transparent 70%)",
        }}
      />

      <div className="w-full max-w-lg relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center mx-auto mb-4 shadow-navy">
            <UtensilsCrossed className="w-7 h-7 text-white" />
          </div>
          <h1 className="font-display text-2xl font-bold text-primary-foreground tracking-tight">
            Complete Your Profile
          </h1>
          <p className="text-primary-foreground/55 text-sm mt-1.5">
            Step {step} of 3 — {STEP_LABELS[step - 1]}
          </p>
        </div>

        {/* Card */}
        <div className="bg-card rounded-2xl shadow-elevated border border-border overflow-hidden">
          <div className="h-1 gradient-accent" />

          <div className="p-8 space-y-6">
            {/* Progress */}
            <StepIndicator current={step} total={3} />

            {/* ── Step 1: Personal Details ─────────────────────── */}
            {step === 1 && (
              <div className="space-y-5" data-ocid="onboarding.step1">
                <div>
                  <h2 className="text-lg font-display font-bold text-foreground">
                    Personal Details
                  </h2>
                  <p className="text-muted-foreground text-sm mt-0.5">
                    Tell us a bit about yourself to get started.
                  </p>
                </div>

                {/* Name */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="onb-name"
                    className="text-sm font-medium text-foreground"
                  >
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="onb-name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: "" }));
                    }}
                    onBlur={() => {
                      if (!name.trim() || name.trim().length < 2)
                        setErrors((p) => ({
                          ...p,
                          name: "Full name must be at least 2 characters",
                        }));
                    }}
                    placeholder="Alexandra Williams"
                    className={`h-11 ${errors.name ? "border-destructive focus-visible:ring-destructive" : ""}`}
                    data-ocid="onboarding.name_input"
                  />
                  {errors.name && (
                    <p
                      className="text-xs text-destructive"
                      data-ocid="onboarding.name_field_error"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="onb-email"
                    className="text-sm font-medium text-foreground"
                  >
                    Email Address{" "}
                    <span className="text-muted-foreground font-normal">
                      (optional)
                    </span>
                  </Label>
                  <Input
                    id="onb-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: "" }));
                    }}
                    onBlur={() => {
                      if (
                        email.trim() &&
                        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
                      )
                        setErrors((p) => ({
                          ...p,
                          email: "Please enter a valid email address",
                        }));
                    }}
                    placeholder="alexandra@example.com"
                    className={`h-11 ${errors.email ? "border-destructive focus-visible:ring-destructive" : ""}`}
                    data-ocid="onboarding.email_input"
                  />
                  {errors.email && (
                    <p
                      className="text-xs text-destructive"
                      data-ocid="onboarding.email_field_error"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <Button
                  className="w-full h-11 gradient-accent text-white font-semibold rounded-xl shadow-navy transition-smooth hover:opacity-90"
                  onClick={() => {
                    if (validateStep1()) setStep(2);
                  }}
                  data-ocid="onboarding.step1_next_button"
                >
                  Continue
                </Button>
              </div>
            )}

            {/* ── Step 2: Role Selection ──────────────────────── */}
            {step === 2 && (
              <div className="space-y-5" data-ocid="onboarding.step2">
                <div>
                  <h2 className="text-lg font-display font-bold text-foreground">
                    How will you use MealMesh Pro?
                  </h2>
                  <p className="text-muted-foreground text-sm mt-0.5">
                    Choose the role that best fits you.
                  </p>
                </div>

                <div
                  className="grid grid-cols-2 gap-4"
                  data-ocid="onboarding.role_select"
                >
                  {/* Customer card */}
                  <button
                    type="button"
                    onClick={() => setRole("customer")}
                    className={`relative flex flex-col items-center gap-3 p-5 rounded-xl border-2 transition-smooth text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      role === "customer"
                        ? "border-accent bg-accent/5 shadow-subtle"
                        : "border-border hover:border-accent/40 hover:bg-muted/40"
                    }`}
                    data-ocid="onboarding.role_customer_card"
                  >
                    {role === "customer" && (
                      <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-accent flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                        role === "customer"
                          ? "bg-accent/15 border border-accent/25"
                          : "bg-muted border border-border"
                      }`}
                    >
                      <User
                        className={`w-6 h-6 ${role === "customer" ? "text-accent" : "text-muted-foreground"}`}
                      />
                    </div>
                    <div className="text-center">
                      <p
                        className={`text-sm font-semibold ${role === "customer" ? "text-foreground" : "text-foreground"}`}
                      >
                        Customer
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                        Order from top restaurants
                      </p>
                    </div>
                  </button>

                  {/* Restaurant Owner card */}
                  <button
                    type="button"
                    onClick={() => setRole("restaurant_owner")}
                    className={`relative flex flex-col items-center gap-3 p-5 rounded-xl border-2 transition-smooth text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      role === "restaurant_owner"
                        ? "border-accent bg-accent/5 shadow-subtle"
                        : "border-border hover:border-accent/40 hover:bg-muted/40"
                    }`}
                    data-ocid="onboarding.role_owner_card"
                  >
                    {role === "restaurant_owner" && (
                      <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-accent flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                        role === "restaurant_owner"
                          ? "bg-accent/15 border border-accent/25"
                          : "bg-muted border border-border"
                      }`}
                    >
                      <ChefHat
                        className={`w-6 h-6 ${role === "restaurant_owner" ? "text-accent" : "text-muted-foreground"}`}
                      />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-semibold text-foreground">
                        Restaurant Owner
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                        List and manage your venue
                      </p>
                    </div>
                  </button>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1 h-11"
                    onClick={() => setStep(1)}
                    data-ocid="onboarding.step2_back_button"
                  >
                    Back
                  </Button>
                  <Button
                    className="flex-1 h-11 gradient-accent text-white font-semibold rounded-xl shadow-navy transition-smooth hover:opacity-90"
                    onClick={() => setStep(3)}
                    data-ocid="onboarding.step2_next_button"
                  >
                    Continue
                  </Button>
                </div>
              </div>
            )}

            {/* ── Step 3: Location ────────────────────────────── */}
            {step === 3 && (
              <div className="space-y-5" data-ocid="onboarding.step3">
                <div>
                  <h2 className="text-lg font-display font-bold text-foreground">
                    Your Location
                  </h2>
                  <p className="text-muted-foreground text-sm mt-0.5">
                    We use your location to surface nearby restaurants and
                    accurate delivery estimates.
                  </p>
                </div>

                {/* Location status */}
                {locationState.status === "idle" && (
                  <Button
                    variant="outline"
                    className="w-full h-12 border-dashed text-muted-foreground hover:border-accent hover:text-accent transition-smooth"
                    onClick={requestLocation}
                    data-ocid="onboarding.location_button"
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    Allow Location Access
                  </Button>
                )}

                {locationState.status === "loading" && (
                  <div
                    className="flex items-center gap-3 p-4 bg-muted rounded-xl border border-border"
                    data-ocid="onboarding.location_loading_state"
                  >
                    <Loader2 className="w-5 h-5 text-accent animate-spin flex-shrink-0" />
                    <p className="text-sm text-foreground">
                      Detecting your location…
                    </p>
                  </div>
                )}

                {locationState.status === "granted" && (
                  <div
                    className="flex items-center gap-3 p-4 bg-accent/5 rounded-xl border border-accent/25"
                    data-ocid="onboarding.location_success_state"
                  >
                    <div className="w-9 h-9 rounded-lg bg-accent/15 border border-accent/20 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4 text-accent" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground">
                        Location captured
                      </p>
                      <p className="text-xs text-muted-foreground font-mono mt-0.5 truncate">
                        {locationState.lat.toFixed(5)},{" "}
                        {locationState.lng.toFixed(5)}
                      </p>
                    </div>
                    <Check className="w-4 h-4 text-accent ml-auto flex-shrink-0" />
                  </div>
                )}

                {locationState.status === "denied" && (
                  <div
                    className="flex items-start gap-3 p-4 bg-muted rounded-xl border border-border"
                    data-ocid="onboarding.location_skipped_state"
                  >
                    <MapPinOff className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Location skipped
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        You can update your location anytime from your profile.
                      </p>
                    </div>
                  </div>
                )}

                {/* Skip option when idle */}
                {locationState.status === "idle" && (
                  <button
                    type="button"
                    className="w-full text-center text-xs text-muted-foreground hover:text-foreground transition-colors py-1"
                    onClick={() => setLocationState({ status: "denied" })}
                    data-ocid="onboarding.skip_location_button"
                  >
                    Skip for now
                  </button>
                )}

                <div className="flex gap-3 pt-1">
                  <Button
                    variant="outline"
                    className="flex-1 h-11"
                    onClick={() => setStep(2)}
                    disabled={isPending}
                    data-ocid="onboarding.step3_back_button"
                  >
                    Back
                  </Button>
                  <Button
                    className="flex-1 h-11 gradient-accent text-white font-semibold rounded-xl shadow-navy transition-smooth hover:opacity-90"
                    onClick={handleSubmit}
                    disabled={isPending || locationState.status === "loading"}
                    data-ocid="onboarding.submit_button"
                  >
                    {isPending ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Creating account…
                      </span>
                    ) : (
                      "Create My Account"
                    )}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-primary-foreground/40 mt-6">
          Your data is stored securely on the Internet Computer. We never sell
          your information.
        </p>
      </div>
    </div>
  );
}
