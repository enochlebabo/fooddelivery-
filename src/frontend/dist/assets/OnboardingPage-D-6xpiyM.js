import { a as useNavigate, e as useAuth, r as reactExports, j as jsxRuntimeExports, d as ue } from "./index-DZmC5jp6.js";
import { c as createLucideIcon, r as useRegisterUser, U as UtensilsCrossed, B as Button, j as UserRole } from "./use-backend-CUN1YRPA.js";
import { I as Input, U as User } from "./index-84E3WfRQ.js";
import { L as Label } from "./label-B-YSPUEy.js";
import { C as Check, a as ChefHat } from "./chef-hat-DafSbm90.js";
import { M as MapPin } from "./map-pin-CDT3x4Ay.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12.75 7.09a3 3 0 0 1 2.16 2.16", key: "1d4wjd" }],
  [
    "path",
    {
      d: "M17.072 17.072c-1.634 2.17-3.527 3.912-4.471 4.727a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 1.432-4.568",
      key: "12yil7"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  ["path", { d: "M8.475 2.818A8 8 0 0 1 20 10c0 1.183-.31 2.377-.81 3.533", key: "lhrkcz" }],
  ["path", { d: "M9.13 9.13a3 3 0 0 0 3.74 3.74", key: "13wojd" }]
];
const MapPinOff = createLucideIcon("map-pin-off", __iconNode);
const STEP_LABELS = ["Personal Details", "Role Selection", "Location"];
function StepIndicator({ current, total }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: [1, 2, 3].slice(0, total).map((stepNum) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: `h-1.5 flex-1 rounded-full transition-colors duration-300 ${stepNum < current ? "bg-accent" : "bg-muted"}`
    }
  ) }, stepNum)) });
}
function OnboardingPage() {
  const navigate = useNavigate();
  const { profile, updateProfile } = useAuth();
  const { mutateAsync: registerUser, isPending } = useRegisterUser();
  const [step, setStep] = reactExports.useState(1);
  const [name, setName] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [role, setRole] = reactExports.useState("customer");
  const [locationState, setLocationState] = reactExports.useState({
    status: "idle"
  });
  const [errors, setErrors] = reactExports.useState({});
  reactExports.useEffect(() => {
    if (profile) navigate("/", { replace: true });
  }, [profile, navigate]);
  function validateStep1() {
    const errs = {};
    if (!name.trim() || name.trim().length < 2)
      errs.name = "Full name must be at least 2 characters";
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      errs.email = "Please enter a valid email address";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }
  const requestLocation = () => {
    if (!navigator.geolocation) {
      ue.error("Geolocation is not supported by your browser");
      setLocationState({ status: "denied" });
      return;
    }
    setLocationState({ status: "loading" });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocationState({
          status: "granted",
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        });
        ue.success("Location captured successfully");
      },
      () => {
        setLocationState({ status: "denied" });
        ue.info("Location skipped — you can update this from your profile.");
      },
      { timeout: 1e4 }
    );
  };
  const handleSubmit = async () => {
    const loc = locationState.status === "granted" ? { lat: locationState.lat, lng: locationState.lng } : { lat: 0, lng: 0 };
    try {
      const user = await registerUser({
        name: name.trim(),
        email: email.trim(),
        role: role === "customer" ? UserRole.customer : UserRole.restaurant_owner,
        location_lat: loc.lat,
        location_lng: loc.lng
      });
      const userProfile = {
        name: user.name,
        email: user.email,
        role: user.role === UserRole.customer ? "customer" : "restaurant_owner",
        location_lat: user.location_lat,
        location_lng: user.location_lng,
        principal_id: user.principal_id.toString()
      };
      updateProfile(userProfile);
      ue.success("Welcome to MealMesh Pro! 🎉");
      navigate(role === "restaurant_owner" ? "/admin" : "/", { replace: true });
    } catch {
      ue.error("Registration failed. Please try again.");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen flex items-center justify-center p-4 relative overflow-hidden",
      style: {
        background: "linear-gradient(160deg, oklch(0.10 0.04 265) 0%, oklch(0.13 0.07 265) 50%, oklch(0.10 0.04 265) 100%)"
      },
      "data-ocid": "onboarding.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "aria-hidden": "true",
            className: "absolute top-[-8rem] left-[-8rem] w-80 h-80 rounded-full pointer-events-none",
            style: {
              background: "radial-gradient(circle, oklch(0.47 0.19 255 / 0.12) 0%, transparent 70%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "aria-hidden": "true",
            className: "absolute bottom-[-6rem] right-[-6rem] w-72 h-72 rounded-full pointer-events-none",
            style: {
              background: "radial-gradient(circle, oklch(0.47 0.19 255 / 0.10) 0%, transparent 70%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-lg relative z-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-accent flex items-center justify-center mx-auto mb-4 shadow-navy", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UtensilsCrossed, { className: "w-7 h-7 text-white" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-primary-foreground tracking-tight", children: "Complete Your Profile" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-primary-foreground/55 text-sm mt-1.5", children: [
              "Step ",
              step,
              " of 3 — ",
              STEP_LABELS[step - 1]
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl shadow-elevated border border-border overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 gradient-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-8 space-y-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(StepIndicator, { current: step, total: 3 }),
              step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "onboarding.step1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-bold text-foreground", children: "Personal Details" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "Tell us a bit about yourself to get started." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "onb-name",
                      className: "text-sm font-medium text-foreground",
                      children: [
                        "Full Name ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "onb-name",
                      value: name,
                      onChange: (e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: "" }));
                      },
                      onBlur: () => {
                        if (!name.trim() || name.trim().length < 2)
                          setErrors((p) => ({
                            ...p,
                            name: "Full name must be at least 2 characters"
                          }));
                      },
                      placeholder: "Alexandra Williams",
                      className: `h-11 ${errors.name ? "border-destructive focus-visible:ring-destructive" : ""}`,
                      "data-ocid": "onboarding.name_input"
                    }
                  ),
                  errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-destructive",
                      "data-ocid": "onboarding.name_field_error",
                      children: errors.name
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "onb-email",
                      className: "text-sm font-medium text-foreground",
                      children: [
                        "Email Address",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal", children: "(optional)" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "onb-email",
                      type: "email",
                      value: email,
                      onChange: (e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: "" }));
                      },
                      onBlur: () => {
                        if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
                          setErrors((p) => ({
                            ...p,
                            email: "Please enter a valid email address"
                          }));
                      },
                      placeholder: "alexandra@example.com",
                      className: `h-11 ${errors.email ? "border-destructive focus-visible:ring-destructive" : ""}`,
                      "data-ocid": "onboarding.email_input"
                    }
                  ),
                  errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-destructive",
                      "data-ocid": "onboarding.email_field_error",
                      children: errors.email
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    className: "w-full h-11 gradient-accent text-white font-semibold rounded-xl shadow-navy transition-smooth hover:opacity-90",
                    onClick: () => {
                      if (validateStep1()) setStep(2);
                    },
                    "data-ocid": "onboarding.step1_next_button",
                    children: "Continue"
                  }
                )
              ] }),
              step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "onboarding.step2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-bold text-foreground", children: "How will you use MealMesh Pro?" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "Choose the role that best fits you." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "grid grid-cols-2 gap-4",
                    "data-ocid": "onboarding.role_select",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: () => setRole("customer"),
                          className: `relative flex flex-col items-center gap-3 p-5 rounded-xl border-2 transition-smooth text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${role === "customer" ? "border-accent bg-accent/5 shadow-subtle" : "border-border hover:border-accent/40 hover:bg-muted/40"}`,
                          "data-ocid": "onboarding.role_customer_card",
                          children: [
                            role === "customer" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3 w-5 h-5 rounded-full bg-accent flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3 h-3 text-white" }) }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: `w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${role === "customer" ? "bg-accent/15 border border-accent/25" : "bg-muted border border-border"}`,
                                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  User,
                                  {
                                    className: `w-6 h-6 ${role === "customer" ? "text-accent" : "text-muted-foreground"}`
                                  }
                                )
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "p",
                                {
                                  className: `text-sm font-semibold ${role === "customer" ? "text-foreground" : "text-foreground"}`,
                                  children: "Customer"
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-relaxed", children: "Order from top restaurants" })
                            ] })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: () => setRole("restaurant_owner"),
                          className: `relative flex flex-col items-center gap-3 p-5 rounded-xl border-2 transition-smooth text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${role === "restaurant_owner" ? "border-accent bg-accent/5 shadow-subtle" : "border-border hover:border-accent/40 hover:bg-muted/40"}`,
                          "data-ocid": "onboarding.role_owner_card",
                          children: [
                            role === "restaurant_owner" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3 w-5 h-5 rounded-full bg-accent flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3 h-3 text-white" }) }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: `w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${role === "restaurant_owner" ? "bg-accent/15 border border-accent/25" : "bg-muted border border-border"}`,
                                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ChefHat,
                                  {
                                    className: `w-6 h-6 ${role === "restaurant_owner" ? "text-accent" : "text-muted-foreground"}`
                                  }
                                )
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Restaurant Owner" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-relaxed", children: "List and manage your venue" })
                            ] })
                          ]
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "outline",
                      className: "flex-1 h-11",
                      onClick: () => setStep(1),
                      "data-ocid": "onboarding.step2_back_button",
                      children: "Back"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      className: "flex-1 h-11 gradient-accent text-white font-semibold rounded-xl shadow-navy transition-smooth hover:opacity-90",
                      onClick: () => setStep(3),
                      "data-ocid": "onboarding.step2_next_button",
                      children: "Continue"
                    }
                  )
                ] })
              ] }),
              step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "onboarding.step3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-bold text-foreground", children: "Your Location" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "We use your location to surface nearby restaurants and accurate delivery estimates." })
                ] }),
                locationState.status === "idle" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    className: "w-full h-12 border-dashed text-muted-foreground hover:border-accent hover:text-accent transition-smooth",
                    onClick: requestLocation,
                    "data-ocid": "onboarding.location_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 mr-2" }),
                      "Allow Location Access"
                    ]
                  }
                ),
                locationState.status === "loading" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-3 p-4 bg-muted rounded-xl border border-border",
                    "data-ocid": "onboarding.location_loading_state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-5 h-5 text-accent animate-spin flex-shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground", children: "Detecting your location…" })
                    ]
                  }
                ),
                locationState.status === "granted" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-3 p-4 bg-accent/5 rounded-xl border border-accent/25",
                    "data-ocid": "onboarding.location_success_state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-accent/15 border border-accent/20 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-accent" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Location captured" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-mono mt-0.5 truncate", children: [
                          locationState.lat.toFixed(5),
                          ",",
                          " ",
                          locationState.lng.toFixed(5)
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4 text-accent ml-auto flex-shrink-0" })
                    ]
                  }
                ),
                locationState.status === "denied" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-start gap-3 p-4 bg-muted rounded-xl border border-border",
                    "data-ocid": "onboarding.location_skipped_state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MapPinOff, { className: "w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Location skipped" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "You can update your location anytime from your profile." })
                      ] })
                    ]
                  }
                ),
                locationState.status === "idle" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "w-full text-center text-xs text-muted-foreground hover:text-foreground transition-colors py-1",
                    onClick: () => setLocationState({ status: "denied" }),
                    "data-ocid": "onboarding.skip_location_button",
                    children: "Skip for now"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "outline",
                      className: "flex-1 h-11",
                      onClick: () => setStep(2),
                      disabled: isPending,
                      "data-ocid": "onboarding.step3_back_button",
                      children: "Back"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      className: "flex-1 h-11 gradient-accent text-white font-semibold rounded-xl shadow-navy transition-smooth hover:opacity-90",
                      onClick: handleSubmit,
                      disabled: isPending || locationState.status === "loading",
                      "data-ocid": "onboarding.submit_button",
                      children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
                        "Creating account…"
                      ] }) : "Create My Account"
                    }
                  )
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-primary-foreground/40 mt-6", children: "Your data is stored securely on the Internet Computer. We never sell your information." })
        ] })
      ]
    }
  );
}
export {
  OnboardingPage as default
};
