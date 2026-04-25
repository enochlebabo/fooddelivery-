import { a as useNavigate, e as useAuth, r as reactExports, j as jsxRuntimeExports, S as Skeleton, d as ue } from "./index-DZmC5jp6.js";
import { L as Layout, k as LogOut, B as Badge, X, h as Plus, i as Separator, j as Trash2 } from "./Layout-6SIRM_zz.js";
import { c as createLucideIcon, h as useGetCurrentUser, i as useUpdateUser, j as UserRole, B as Button } from "./use-backend-CUN1YRPA.js";
import { C as Card, a as CardHeader, b as CardContent, S as Switch } from "./switch-DvRcfvIv.js";
import { I as Input } from "./index-84E3WfRQ.js";
import { L as Label } from "./label-B-YSPUEy.js";
import { S as Shield } from "./shield-BgoPihko.js";
import { M as MapPin } from "./map-pin-CDT3x4Ay.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
];
const House = createLucideIcon("house", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 20h9", key: "t2du7b" }],
  [
    "path",
    {
      d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",
      key: "1ykcvy"
    }
  ],
  ["path", { d: "m15 5 3 3", key: "1w25hb" }]
];
const PencilLine = createLucideIcon("pencil-line", __iconNode$1);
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
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode);
function ProfilePage() {
  const navigate = useNavigate();
  const { logout, updateProfile } = useAuth();
  const { data: userView, isLoading } = useGetCurrentUser();
  const { mutateAsync: updateUserMutation, isPending } = useUpdateUser();
  const [isEditing, setIsEditing] = reactExports.useState(false);
  const [formName, setFormName] = reactExports.useState("");
  const [formEmail, setFormEmail] = reactExports.useState("");
  const [addresses, setAddresses] = reactExports.useState([
    {
      id: "1",
      street: "123 Maple Street",
      city: "New York",
      state: "NY",
      isDefault: true
    },
    {
      id: "2",
      street: "88 Ocean Drive",
      city: "Miami",
      state: "FL",
      isDefault: false
    }
  ]);
  const [showAddForm, setShowAddForm] = reactExports.useState(false);
  const [newStreet, setNewStreet] = reactExports.useState("");
  const [newCity, setNewCity] = reactExports.useState("");
  const [newState, setNewState] = reactExports.useState("");
  function startEdit() {
    if (!userView) return;
    setFormName(userView.name);
    setFormEmail(userView.email);
    setIsEditing(true);
  }
  async function handleSave() {
    if (!userView) return;
    try {
      const updated = await updateUserMutation({
        name: formName,
        email: formEmail,
        location_lat: userView.location_lat,
        location_lng: userView.location_lng
      });
      updateProfile({
        name: updated.name,
        email: updated.email,
        role: updated.role === UserRole.restaurant_owner ? "restaurant_owner" : "customer",
        location_lat: updated.location_lat,
        location_lng: updated.location_lng,
        principal_id: updated.principal_id.toString()
      });
      setIsEditing(false);
      ue.success("Profile updated successfully");
    } catch {
      ue.error("Failed to update profile");
    }
  }
  function handleLogout() {
    logout();
    navigate("/login");
  }
  function addAddress() {
    if (!newStreet.trim() || !newCity.trim() || !newState.trim()) {
      ue.error("Please fill in all address fields");
      return;
    }
    const id = `addr-${addresses.length + 1}`;
    setAddresses((prev) => [
      ...prev,
      {
        id,
        street: newStreet,
        city: newCity,
        state: newState,
        isDefault: false
      }
    ]);
    setNewStreet("");
    setNewCity("");
    setNewState("");
    setShowAddForm(false);
    ue.success("Address added");
  }
  function deleteAddress(id) {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    ue.success("Address removed");
  }
  function setDefaultAddress(id) {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  }
  const isOwner = (userView == null ? void 0 : userView.role) === UserRole.restaurant_owner;
  const roleName = isOwner ? "Restaurant Owner" : "Customer";
  const initials = (userView == null ? void 0 : userView.name) ? userView.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) : "?";
  const memberSince = userView ? new Date(Number(userView.created_at) / 1e6).toLocaleDateString(
    "en-US",
    {
      month: "long",
      year: "numeric"
    }
  ) : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/30 min-h-full py-10", "data-ocid": "profile.page", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "My Profile" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Manage your account details and preferences" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          onClick: handleLogout,
          className: "gap-2 border-destructive/40 text-destructive hover:bg-destructive/5",
          "data-ocid": "profile.logout_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4" }),
            "Log out"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "shadow-subtle rounded-xl overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "gradient-navy pb-8 pt-8 px-8", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-5",
          "data-ocid": "profile.loading_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-20 h-20 rounded-full bg-primary-foreground/20" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-40 bg-primary-foreground/20" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-56 bg-primary-foreground/20" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32 bg-primary-foreground/20" })
            ] })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-20 h-20 rounded-full gradient-accent flex items-center justify-center text-2xl font-bold text-white shadow-navy flex-shrink-0 select-none",
            "aria-label": `Avatar for ${userView == null ? void 0 : userView.name}`,
            children: initials
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-primary-foreground font-display truncate", children: userView == null ? void 0 : userView.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-accent/25 text-accent-foreground border-accent/30 border gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3 h-3" }),
              roleName
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-primary-foreground/70 truncate", children: userView == null ? void 0 : userView.email }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-primary-foreground/50", children: [
            "Member since ",
            memberSince
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-8 bg-card", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-32" })
      ] }) : !isEditing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "Full Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium", children: userView == null ? void 0 : userView.name })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "Email Address" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium", children: userView == null ? void 0 : userView.email })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            variant: "outline",
            onClick: startEdit,
            className: "gap-2",
            "data-ocid": "profile.edit_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(PencilLine, { className: "w-4 h-4" }),
              "Edit Profile"
            ]
          }
        )
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "profile-name", children: "Full Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "profile-name",
                value: formName,
                onChange: (e) => setFormName(e.target.value),
                placeholder: "Your full name",
                "data-ocid": "profile.name_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "profile-email", children: [
              "Email Address",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 text-xs text-muted-foreground font-normal", children: "(cannot be changed)" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "profile-email",
                value: formEmail,
                disabled: true,
                className: "bg-muted/50 cursor-not-allowed opacity-60",
                "data-ocid": "profile.email_input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              onClick: handleSave,
              disabled: isPending,
              className: "gap-2 gradient-accent text-white border-0",
              "data-ocid": "profile.save_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4" }),
                isPending ? "Saving…" : "Save Changes"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "ghost",
              onClick: () => setIsEditing(false),
              className: "gap-2",
              "data-ocid": "profile.cancel_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" }),
                "Cancel"
              ]
            }
          )
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "shadow-subtle rounded-xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-8 pt-7 pb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-semibold text-base flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-accent" }),
          "Saved Addresses"
        ] }),
        !showAddForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            variant: "outline",
            className: "gap-2 text-accent border-accent/30 hover:bg-accent/5",
            onClick: () => setShowAddForm(true),
            "data-ocid": "profile.add_address_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
              "Add Address"
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-8 py-6 space-y-3", children: [
        addresses.length === 0 && !showAddForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "text-center py-8 text-muted-foreground text-sm",
            "data-ocid": "profile.addresses_empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "w-8 h-8 mx-auto mb-2 opacity-40" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "No saved addresses yet" })
            ]
          }
        ),
        addresses.map((addr, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center justify-between gap-3 p-4 rounded-lg border border-border bg-muted/20 hover:bg-muted/40 transition-colors",
            "data-ocid": `profile.address_item.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `mt-0.5 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${addr.isDefault ? "bg-accent/15 text-accent" : "bg-muted text-muted-foreground"}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground text-sm truncate", children: addr.street }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    addr.city,
                    ", ",
                    addr.state
                  ] }),
                  addr.isDefault && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "mt-1 text-xs border-accent/40 text-accent bg-accent/5",
                      children: "Default"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: `default-${addr.id}`,
                      className: "text-xs text-muted-foreground",
                      children: "Default"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Switch,
                    {
                      id: `default-${addr.id}`,
                      checked: addr.isDefault,
                      onCheckedChange: () => setDefaultAddress(addr.id),
                      "data-ocid": `profile.address_default_switch.${i + 1}`
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "icon",
                    className: "h-8 w-8 text-destructive/60 hover:text-destructive hover:bg-destructive/5",
                    onClick: () => deleteAddress(addr.id),
                    "aria-label": "Delete address",
                    "data-ocid": `profile.address_delete_button.${i + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                  }
                )
              ] })
            ]
          },
          addr.id
        )),
        showAddForm && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-accent/20 rounded-lg p-5 bg-accent/5 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h4", { className: "font-semibold text-sm flex items-center gap-2 text-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 text-accent" }),
            "New Address"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "new-street", children: "Street" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "new-street",
                  value: newStreet,
                  onChange: (e) => setNewStreet(e.target.value),
                  placeholder: "123 Main St",
                  "data-ocid": "profile.new_address_street_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "new-city", children: "City" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "new-city",
                    value: newCity,
                    onChange: (e) => setNewCity(e.target.value),
                    placeholder: "New York",
                    "data-ocid": "profile.new_address_city_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "new-state", children: "State" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "new-state",
                    value: newState,
                    onChange: (e) => setNewState(e.target.value),
                    placeholder: "NY",
                    "data-ocid": "profile.new_address_state_input"
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                onClick: addAddress,
                className: "gradient-accent text-white border-0 gap-2",
                "data-ocid": "profile.new_address_submit_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                  "Add Address"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "ghost",
                onClick: () => {
                  setShowAddForm(false);
                  setNewStreet("");
                  setNewCity("");
                  setNewState("");
                },
                "data-ocid": "profile.new_address_cancel_button",
                children: "Cancel"
              }
            )
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "shadow-subtle rounded-xl border-destructive/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "px-8 py-6 flex items-center justify-between gap-4 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-5 h-5 text-destructive/70" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm", children: "Sign out of your account" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "You'll need to authenticate again to access protected features" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          onClick: handleLogout,
          className: "gap-2 border-destructive/40 text-destructive hover:bg-destructive/5",
          "data-ocid": "profile.logout_confirm_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4" }),
            "Log out"
          ]
        }
      )
    ] }) })
  ] }) }) });
}
export {
  ProfilePage as default
};
