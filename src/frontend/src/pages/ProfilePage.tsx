import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  Home,
  LogOut,
  MapPin,
  PencilLine,
  Plus,
  Save,
  Shield,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { UserRole } from "../backend";
import { Layout } from "../components/Layout";
import { useAuth } from "../hooks/use-auth";
import { useGetCurrentUser, useUpdateUser } from "../hooks/use-backend";

interface SavedAddress {
  id: string;
  street: string;
  city: string;
  state: string;
  isDefault: boolean;
}

export default function ProfilePage() {
  const navigate = useNavigate();
  const { logout, updateProfile } = useAuth();
  const { data: userView, isLoading } = useGetCurrentUser();
  const { mutateAsync: updateUserMutation, isPending } = useUpdateUser();

  // Edit form
  const [isEditing, setIsEditing] = useState(false);
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");

  // Addresses (UI only, local state)
  const [addresses, setAddresses] = useState<SavedAddress[]>([
    {
      id: "1",
      street: "123 Maple Street",
      city: "New York",
      state: "NY",
      isDefault: true,
    },
    {
      id: "2",
      street: "88 Ocean Drive",
      city: "Miami",
      state: "FL",
      isDefault: false,
    },
  ]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newStreet, setNewStreet] = useState("");
  const [newCity, setNewCity] = useState("");
  const [newState, setNewState] = useState("");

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
        location_lng: userView.location_lng,
      });
      updateProfile({
        name: updated.name,
        email: updated.email,
        role:
          updated.role === UserRole.restaurant_owner
            ? "restaurant_owner"
            : "customer",
        location_lat: updated.location_lat,
        location_lng: updated.location_lng,
        principal_id: updated.principal_id.toString(),
      });
      setIsEditing(false);
      toast.success("Profile updated successfully");
    } catch {
      toast.error("Failed to update profile");
    }
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  function addAddress() {
    if (!newStreet.trim() || !newCity.trim() || !newState.trim()) {
      toast.error("Please fill in all address fields");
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
        isDefault: false,
      },
    ]);
    setNewStreet("");
    setNewCity("");
    setNewState("");
    setShowAddForm(false);
    toast.success("Address added");
  }

  function deleteAddress(id: string) {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    toast.success("Address removed");
  }

  function setDefaultAddress(id: string) {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  }

  const isOwner = userView?.role === UserRole.restaurant_owner;
  const roleName = isOwner ? "Restaurant Owner" : "Customer";

  const initials = userView?.name
    ? userView.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";

  const memberSince = userView
    ? new Date(Number(userView.created_at) / 1_000_000).toLocaleDateString(
        "en-US",
        {
          month: "long",
          year: "numeric",
        },
      )
    : "";

  return (
    <Layout>
      <div className="bg-muted/30 min-h-full py-10" data-ocid="profile.page">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Page heading */}
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-display font-bold text-foreground">
                My Profile
              </h1>
              <p className="text-sm text-muted-foreground mt-0.5">
                Manage your account details and preferences
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="gap-2 border-destructive/40 text-destructive hover:bg-destructive/5"
              data-ocid="profile.logout_button"
            >
              <LogOut className="w-4 h-4" />
              Log out
            </Button>
          </div>

          {/* Profile card */}
          <Card className="shadow-subtle rounded-xl overflow-hidden">
            {/* Navy header banner */}
            <CardHeader className="gradient-navy pb-8 pt-8 px-8">
              {isLoading ? (
                <div
                  className="flex items-center gap-5"
                  data-ocid="profile.loading_state"
                >
                  <Skeleton className="w-20 h-20 rounded-full bg-primary-foreground/20" />
                  <div className="space-y-2">
                    <Skeleton className="h-6 w-40 bg-primary-foreground/20" />
                    <Skeleton className="h-4 w-56 bg-primary-foreground/20" />
                    <Skeleton className="h-4 w-32 bg-primary-foreground/20" />
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-5">
                  {/* Initials avatar */}
                  <div
                    className="w-20 h-20 rounded-full gradient-accent flex items-center justify-center text-2xl font-bold text-white shadow-navy flex-shrink-0 select-none"
                    aria-label={`Avatar for ${userView?.name}`}
                  >
                    {initials}
                  </div>
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h2 className="text-xl font-bold text-primary-foreground font-display truncate">
                        {userView?.name}
                      </h2>
                      <Badge className="bg-accent/25 text-accent-foreground border-accent/30 border gap-1">
                        <Shield className="w-3 h-3" />
                        {roleName}
                      </Badge>
                    </div>
                    <p className="text-sm text-primary-foreground/70 truncate">
                      {userView?.email}
                    </p>
                    <p className="text-xs text-primary-foreground/50">
                      Member since {memberSince}
                    </p>
                  </div>
                </div>
              )}
            </CardHeader>

            {/* Edit form */}
            <CardContent className="p-8 bg-card">
              {isLoading ? (
                <div className="space-y-4">
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-9 w-32" />
                </div>
              ) : !isEditing ? (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        Full Name
                      </p>
                      <p className="text-foreground font-medium">
                        {userView?.name}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        Email Address
                      </p>
                      <p className="text-foreground font-medium">
                        {userView?.email}
                      </p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={startEdit}
                    className="gap-2"
                    data-ocid="profile.edit_button"
                  >
                    <PencilLine className="w-4 h-4" />
                    Edit Profile
                  </Button>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="profile-name">Full Name</Label>
                      <Input
                        id="profile-name"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder="Your full name"
                        data-ocid="profile.name_input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="profile-email">
                        Email Address
                        <span className="ml-1.5 text-xs text-muted-foreground font-normal">
                          (cannot be changed)
                        </span>
                      </Label>
                      <Input
                        id="profile-email"
                        value={formEmail}
                        disabled
                        className="bg-muted/50 cursor-not-allowed opacity-60"
                        data-ocid="profile.email_input"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button
                      size="sm"
                      onClick={handleSave}
                      disabled={isPending}
                      className="gap-2 gradient-accent text-white border-0"
                      data-ocid="profile.save_button"
                    >
                      <Save className="w-4 h-4" />
                      {isPending ? "Saving…" : "Save Changes"}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setIsEditing(false)}
                      className="gap-2"
                      data-ocid="profile.cancel_button"
                    >
                      <X className="w-4 h-4" />
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Saved Addresses */}
          <Card className="shadow-subtle rounded-xl">
            <div className="px-8 pt-7 pb-5">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-base flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-accent" />
                  Saved Addresses
                </h3>
                {!showAddForm && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="gap-2 text-accent border-accent/30 hover:bg-accent/5"
                    onClick={() => setShowAddForm(true)}
                    data-ocid="profile.add_address_button"
                  >
                    <Plus className="w-4 h-4" />
                    Add Address
                  </Button>
                )}
              </div>
            </div>

            <Separator />

            <div className="px-8 py-6 space-y-3">
              {addresses.length === 0 && !showAddForm && (
                <div
                  className="text-center py-8 text-muted-foreground text-sm"
                  data-ocid="profile.addresses_empty_state"
                >
                  <Home className="w-8 h-8 mx-auto mb-2 opacity-40" />
                  <p>No saved addresses yet</p>
                </div>
              )}

              {addresses.map((addr, i) => (
                <div
                  key={addr.id}
                  className="flex items-center justify-between gap-3 p-4 rounded-lg border border-border bg-muted/20 hover:bg-muted/40 transition-colors"
                  data-ocid={`profile.address_item.${i + 1}`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className={`mt-0.5 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        addr.isDefault
                          ? "bg-accent/15 text-accent"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-foreground text-sm truncate">
                        {addr.street}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {addr.city}, {addr.state}
                      </p>
                      {addr.isDefault && (
                        <Badge
                          variant="outline"
                          className="mt-1 text-xs border-accent/40 text-accent bg-accent/5"
                        >
                          Default
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="flex items-center gap-2">
                      <Label
                        htmlFor={`default-${addr.id}`}
                        className="text-xs text-muted-foreground"
                      >
                        Default
                      </Label>
                      <Switch
                        id={`default-${addr.id}`}
                        checked={addr.isDefault}
                        onCheckedChange={() => setDefaultAddress(addr.id)}
                        data-ocid={`profile.address_default_switch.${i + 1}`}
                      />
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive/60 hover:text-destructive hover:bg-destructive/5"
                      onClick={() => deleteAddress(addr.id)}
                      aria-label="Delete address"
                      data-ocid={`profile.address_delete_button.${i + 1}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              ))}

              {/* Add address form */}
              {showAddForm && (
                <div className="border border-accent/20 rounded-lg p-5 bg-accent/5 space-y-4">
                  <h4 className="font-semibold text-sm flex items-center gap-2 text-foreground">
                    <Plus className="w-4 h-4 text-accent" />
                    New Address
                  </h4>
                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="new-street">Street</Label>
                      <Input
                        id="new-street"
                        value={newStreet}
                        onChange={(e) => setNewStreet(e.target.value)}
                        placeholder="123 Main St"
                        data-ocid="profile.new_address_street_input"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <Label htmlFor="new-city">City</Label>
                        <Input
                          id="new-city"
                          value={newCity}
                          onChange={(e) => setNewCity(e.target.value)}
                          placeholder="New York"
                          data-ocid="profile.new_address_city_input"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="new-state">State</Label>
                        <Input
                          id="new-state"
                          value={newState}
                          onChange={(e) => setNewState(e.target.value)}
                          placeholder="NY"
                          data-ocid="profile.new_address_state_input"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button
                      size="sm"
                      onClick={addAddress}
                      className="gradient-accent text-white border-0 gap-2"
                      data-ocid="profile.new_address_submit_button"
                    >
                      <Plus className="w-4 h-4" />
                      Add Address
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setShowAddForm(false);
                        setNewStreet("");
                        setNewCity("");
                        setNewState("");
                      }}
                      data-ocid="profile.new_address_cancel_button"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Sign out section */}
          <Card className="shadow-subtle rounded-xl border-destructive/20">
            <CardContent className="px-8 py-6 flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0">
                  <LogOut className="w-5 h-5 text-destructive/70" />
                </div>
                <div>
                  <p className="font-semibold text-sm">
                    Sign out of your account
                  </p>
                  <p className="text-xs text-muted-foreground">
                    You'll need to authenticate again to access protected
                    features
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={handleLogout}
                className="gap-2 border-destructive/40 text-destructive hover:bg-destructive/5"
                data-ocid="profile.logout_confirm_button"
              >
                <LogOut className="w-4 h-4" />
                Log out
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
