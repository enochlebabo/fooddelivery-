import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertCircle,
  CheckCircle2,
  ChefHat,
  Clock,
  Edit2,
  Package,
  Plus,
  ShoppingBag,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import type { MenuItemView, OrderView, RestaurantView } from "../backend";
import { OrderStatus } from "../backend";
import { Layout } from "../components/Layout";
import { useAuth } from "../hooks/use-auth";
import {
  useAddMenuItem,
  useCreateRestaurant,
  useGetMenuItems,
  useGetRestaurantOrders,
  useGetRestaurants,
  useUpdateMenuItem,
  useUpdateOrderStatus,
  useUpdateRestaurant,
} from "../hooks/use-backend";

// ── Constants ─────────────────────────────────────────────────────────────────

const CATEGORY_OPTIONS = [
  "Starters",
  "Mains",
  "Desserts",
  "Drinks",
  "Beverages",
];

const STATUS_OPTIONS: { value: OrderStatus; label: string }[] = [
  { value: OrderStatus.pending, label: "Pending" },
  { value: OrderStatus.preparing, label: "Preparing" },
  { value: OrderStatus.ready, label: "Ready" },
  { value: OrderStatus.out_for_delivery, label: "Out for Delivery" },
  { value: OrderStatus.delivered, label: "Delivered" },
  { value: OrderStatus.cancelled, label: "Cancelled" },
];

// ── Types ─────────────────────────────────────────────────────────────────────

type MenuFormData = {
  name: string;
  description: string;
  price: string;
  category: string;
  image_url: string;
};

type RestaurantFormData = {
  name: string;
  cuisine_type: string;
  description: string;
  delivery_time_mins: string;
  min_order: string;
  image_url: string;
};

const EMPTY_MENU_FORM: MenuFormData = {
  name: "",
  description: "",
  price: "",
  category: "Mains",
  image_url: "",
};

function defaultRestaurantForm(r?: RestaurantView): RestaurantFormData {
  return {
    name: r?.name ?? "",
    cuisine_type: r?.cuisine_type ?? "",
    description: r?.description ?? "",
    delivery_time_mins: r ? String(Number(r.delivery_time_mins)) : "",
    min_order: r ? String(r.min_order) : "",
    image_url: r?.image_url ?? "",
  };
}

// ── SectionHeader ──────────────────────────────────────────────────────────────

function SectionHeader({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: React.ElementType;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
        <Icon className="w-5 h-5 text-accent" />
      </div>
      <div>
        <h2 className="font-display font-semibold text-foreground text-lg leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        )}
      </div>
    </div>
  );
}

// ── Restaurant Form ────────────────────────────────────────────────────────────

function RestaurantForm({
  initial,
  restaurantId,
}: {
  initial: RestaurantFormData;
  restaurantId?: string;
}) {
  const [form, setForm] = useState<RestaurantFormData>(initial);
  const createRestaurant = useCreateRestaurant();
  const updateRestaurant = useUpdateRestaurant();
  const isEdit = !!restaurantId;

  const setField = (key: keyof RestaurantFormData) => (val: string) =>
    setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: form.name.trim(),
      cuisine_type: form.cuisine_type.trim(),
      description: form.description.trim(),
      delivery_time_mins: BigInt(Number(form.delivery_time_mins) || 0),
      min_order: Number(form.min_order) || 0,
      image_url: form.image_url.trim(),
    };
    try {
      if (isEdit && restaurantId) {
        await updateRestaurant.mutateAsync({ ...payload, id: restaurantId });
        toast.success("Restaurant updated successfully");
      } else {
        await createRestaurant.mutateAsync(payload);
        toast.success("Restaurant created! Pending approval.");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const isPending = createRestaurant.isPending || updateRestaurant.isPending;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="rf-name">Restaurant Name</Label>
          <Input
            id="rf-name"
            placeholder="e.g. The Golden Fork"
            value={form.name}
            onChange={(e) => setField("name")(e.target.value)}
            required
            data-ocid="admin.restaurant_name_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="rf-cuisine">Cuisine Type</Label>
          <Input
            id="rf-cuisine"
            placeholder="e.g. Italian, Japanese"
            value={form.cuisine_type}
            onChange={(e) => setField("cuisine_type")(e.target.value)}
            required
            data-ocid="admin.restaurant_cuisine_input"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="rf-description">Description</Label>
        <Textarea
          id="rf-description"
          placeholder="Describe your restaurant…"
          className="min-h-[80px] resize-none"
          value={form.description}
          onChange={(e) => setField("description")(e.target.value)}
          required
          data-ocid="admin.restaurant_description_input"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="rf-delivery">Delivery Time (mins)</Label>
          <Input
            id="rf-delivery"
            type="number"
            min={1}
            placeholder="e.g. 30"
            value={form.delivery_time_mins}
            onChange={(e) => setField("delivery_time_mins")(e.target.value)}
            required
            data-ocid="admin.restaurant_delivery_time_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="rf-min-order">Min Order ($)</Label>
          <Input
            id="rf-min-order"
            type="number"
            min={0}
            step="0.01"
            placeholder="e.g. 15"
            value={form.min_order}
            onChange={(e) => setField("min_order")(e.target.value)}
            required
            data-ocid="admin.restaurant_min_order_input"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="rf-image">Image URL</Label>
        <Input
          id="rf-image"
          type="url"
          placeholder="https://…"
          value={form.image_url}
          onChange={(e) => setField("image_url")(e.target.value)}
          data-ocid="admin.restaurant_image_input"
        />
      </div>

      <Button
        type="submit"
        disabled={isPending}
        className="w-full"
        data-ocid={
          isEdit
            ? "admin.update_restaurant_button"
            : "admin.create_restaurant_button"
        }
      >
        {isPending
          ? isEdit
            ? "Saving…"
            : "Creating…"
          : isEdit
            ? "Save Changes"
            : "Create Restaurant"}
      </Button>
    </form>
  );
}

// ── Menu Item Dialog ────────────────────────────────────────────────────────────

function MenuItemDialog({
  restaurantId,
  editItem,
  open,
  onClose,
}: {
  restaurantId: string;
  editItem: MenuItemView | null;
  open: boolean;
  onClose: () => void;
}) {
  const [form, setForm] = useState<MenuFormData>(EMPTY_MENU_FORM);
  const addMenuItem = useAddMenuItem();
  const updateMenuItem = useUpdateMenuItem();

  useEffect(() => {
    if (editItem) {
      setForm({
        name: editItem.name,
        description: editItem.description,
        price: String(editItem.price),
        category: editItem.category,
        image_url: editItem.image_url,
      });
    } else {
      setForm(EMPTY_MENU_FORM);
    }
  }, [editItem]);

  const setField = (key: keyof MenuFormData) => (val: string) =>
    setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const base = {
      restaurant_id: restaurantId,
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      category: form.category,
      image_url: form.image_url.trim(),
    };
    try {
      if (editItem) {
        await updateMenuItem.mutateAsync({
          ...base,
          id: editItem.id,
          is_available: editItem.is_available,
        });
        toast.success("Menu item updated");
      } else {
        await addMenuItem.mutateAsync(base);
        toast.success("Menu item added");
      }
      onClose();
    } catch {
      toast.error("Failed to save menu item");
    }
  };

  const isPending = addMenuItem.isPending || updateMenuItem.isPending;

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md" data-ocid="admin.menu_item_dialog">
        <DialogHeader>
          <DialogTitle className="font-display">
            {editItem ? "Edit Menu Item" : "Add Menu Item"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-1.5">
            <Label htmlFor="mi-name">Name</Label>
            <Input
              id="mi-name"
              placeholder="e.g. Truffle Pasta"
              value={form.name}
              onChange={(e) => setField("name")(e.target.value)}
              required
              data-ocid="admin.menu_item_name_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="mi-desc">Description</Label>
            <Textarea
              id="mi-desc"
              placeholder="Describe this dish…"
              className="min-h-[70px] resize-none"
              value={form.description}
              onChange={(e) => setField("description")(e.target.value)}
              data-ocid="admin.menu_item_description_input"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="mi-price">Price ($)</Label>
              <Input
                id="mi-price"
                type="number"
                min={0}
                step="0.01"
                placeholder="0.00"
                value={form.price}
                onChange={(e) => setField("price")(e.target.value)}
                required
                data-ocid="admin.menu_item_price_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="mi-category">Category</Label>
              <Select
                value={form.category}
                onValueChange={setField("category")}
              >
                <SelectTrigger
                  id="mi-category"
                  data-ocid="admin.menu_item_category_select"
                >
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORY_OPTIONS.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="mi-img">Image URL</Label>
            <Input
              id="mi-img"
              type="url"
              placeholder="https://…"
              value={form.image_url}
              onChange={(e) => setField("image_url")(e.target.value)}
              data-ocid="admin.menu_item_image_input"
            />
          </div>
          <div className="flex gap-3 pt-1">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={onClose}
              data-ocid="admin.menu_item_cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="flex-1"
              data-ocid="admin.menu_item_submit_button"
            >
              {isPending ? "Saving…" : editItem ? "Save Changes" : "Add Item"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ── Menu Management Tab ────────────────────────────────────────────────────────

function MenuManagementTab({ restaurantId }: { restaurantId: string }) {
  const { data: items = [], isLoading } = useGetMenuItems(restaurantId);
  const updateMenuItem = useUpdateMenuItem();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editItem, setEditItem] = useState<MenuItemView | null>(null);

  const handleToggle = async (item: MenuItemView) => {
    try {
      await updateMenuItem.mutateAsync({
        id: item.id,
        restaurant_id: item.restaurant_id,
        name: item.name,
        description: item.description,
        price: item.price,
        category: item.category,
        image_url: item.image_url,
        is_available: !item.is_available,
      });
      toast.success(
        `${item.name} is now ${!item.is_available ? "available" : "unavailable"}`,
      );
    } catch {
      toast.error("Failed to update availability");
    }
  };

  const grouped = useMemo(() => {
    const map = new Map<string, MenuItemView[]>();
    for (const item of items) {
      const arr = map.get(item.category) ?? [];
      arr.push(item);
      map.set(item.category, arr);
    }
    return map;
  }, [items]);

  const openAdd = () => {
    setEditItem(null);
    setDialogOpen(true);
  };

  const openEdit = (item: MenuItemView) => {
    setEditItem(item);
    setDialogOpen(true);
  };

  if (isLoading) {
    return (
      <div
        className="flex items-center justify-center py-16 text-muted-foreground"
        data-ocid="admin.menu_loading_state"
      >
        <div className="text-center space-y-2">
          <ChefHat className="w-10 h-10 mx-auto opacity-30 animate-pulse" />
          <p className="text-sm">Loading menu items…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {items.length} item{items.length !== 1 ? "s" : ""} on your menu
        </p>
        <Button
          size="sm"
          onClick={openAdd}
          className="gap-2"
          data-ocid="admin.add_menu_item_button"
        >
          <Plus className="w-4 h-4" />
          Add Item
        </Button>
      </div>

      {items.length === 0 ? (
        <div
          className="text-center py-16 border border-dashed border-border rounded-xl bg-muted/20"
          data-ocid="admin.menu_empty_state"
        >
          <UtensilsCrossed className="w-12 h-12 mx-auto text-muted-foreground/40 mb-3" />
          <p className="font-semibold text-foreground mb-1">
            No menu items yet
          </p>
          <p className="text-sm text-muted-foreground mb-4">
            Add your first dish to start attracting customers
          </p>
          <Button
            size="sm"
            onClick={openAdd}
            data-ocid="admin.add_first_menu_item_button"
          >
            Add Your First Item
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {Array.from(grouped.entries()).map(([category, catItems]) => (
            <div key={category} className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground px-1">
                {category}
              </h3>
              <div className="rounded-xl border border-border overflow-hidden">
                {catItems.map((item, idx) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 px-4 py-3 bg-card border-b border-border last:border-b-0 hover:bg-muted/20 transition-colors"
                    data-ocid={`admin.menu_item.${idx + 1}`}
                  >
                    {item.image_url && (
                      <img
                        src={item.image_url}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground text-sm truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {item.description}
                      </p>
                    </div>
                    <span className="font-semibold text-foreground text-sm flex-shrink-0">
                      ${item.price.toFixed(2)}
                    </span>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span
                        className={`text-xs ${item.is_available ? "text-emerald-600" : "text-muted-foreground"}`}
                      >
                        {item.is_available ? "On" : "Off"}
                      </span>
                      <Switch
                        checked={item.is_available}
                        onCheckedChange={() => handleToggle(item)}
                        disabled={updateMenuItem.isPending}
                        aria-label={`Toggle ${item.name} availability`}
                        data-ocid={`admin.menu_availability_toggle.${idx + 1}`}
                      />
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="flex-shrink-0"
                      onClick={() => openEdit(item)}
                      aria-label={`Edit ${item.name}`}
                      data-ocid={`admin.menu_item_edit_button.${idx + 1}`}
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <MenuItemDialog
        restaurantId={restaurantId}
        editItem={editItem}
        open={dialogOpen}
        onClose={() => {
          setDialogOpen(false);
          setEditItem(null);
        }}
      />
    </div>
  );
}

// ── Order Card ─────────────────────────────────────────────────────────────────

function statusBadgeVariant(
  status: OrderStatus,
): "default" | "secondary" | "destructive" | "outline" {
  if (status === OrderStatus.delivered) return "default";
  if (status === OrderStatus.cancelled) return "destructive";
  if (
    status === OrderStatus.preparing ||
    status === OrderStatus.ready ||
    status === OrderStatus.out_for_delivery
  )
    return "secondary";
  return "outline";
}

function OrderCard({ order, index }: { order: OrderView; index: number }) {
  const updateOrderStatus = useUpdateOrderStatus();
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus>(
    order.status,
  );

  const handleStatusChange = async (newStatus: OrderStatus) => {
    setSelectedStatus(newStatus);
    try {
      await updateOrderStatus.mutateAsync({
        orderId: order.id,
        status: newStatus,
      });
      toast.success("Order status updated");
    } catch {
      setSelectedStatus(order.status);
      toast.error("Failed to update order status");
    }
  };

  const statusOption = STATUS_OPTIONS.find((o) => o.value === order.status);
  const date = new Date(Number(order.created_at) / 1_000_000);

  return (
    <Card
      className="bg-card shadow-subtle border border-border rounded-xl"
      data-ocid={`admin.order_card.${index}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="font-mono text-xs text-muted-foreground">
                #{order.id.slice(0, 14)}…
              </span>
              <Badge variant={statusBadgeVariant(order.status)}>
                {statusOption?.label ?? order.status}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="w-3 h-3 flex-shrink-0" />
              {date.toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="font-bold text-foreground text-lg leading-tight">
              ${order.total.toFixed(2)}
            </p>
            <p className="text-xs text-muted-foreground">
              {order.items.length} item{order.items.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0 space-y-4">
        <div className="bg-muted/40 rounded-lg px-3 py-2.5 space-y-1">
          {order.items.map((item) => (
            <div
              key={item.item_id}
              className="flex justify-between text-sm gap-4"
            >
              <span className="text-foreground truncate">
                {Number(item.quantity)}× {item.name}
              </span>
              <span className="text-muted-foreground font-medium flex-shrink-0">
                ${(item.price * Number(item.quantity)).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Label className="text-xs text-muted-foreground flex-shrink-0">
            Status
          </Label>
          <Select
            value={selectedStatus}
            onValueChange={(v) => handleStatusChange(v as OrderStatus)}
            disabled={updateOrderStatus.isPending}
          >
            <SelectTrigger
              className="flex-1 h-8 text-sm"
              data-ocid={`admin.order_status_select.${index}`}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}

// ── Incoming Orders Tab ────────────────────────────────────────────────────────

function IncomingOrdersTab({ restaurantId }: { restaurantId: string }) {
  const { data: orders = [], isLoading } = useGetRestaurantOrders(restaurantId);

  const sorted = useMemo(
    () =>
      [...orders].sort((a, b) => Number(b.created_at) - Number(a.created_at)),
    [orders],
  );

  if (isLoading) {
    return (
      <div
        className="flex items-center justify-center py-16 text-muted-foreground"
        data-ocid="admin.orders_loading_state"
      >
        <div className="text-center space-y-2">
          <Package className="w-10 h-10 mx-auto opacity-30 animate-pulse" />
          <p className="text-sm">Loading orders…</p>
        </div>
      </div>
    );
  }

  if (sorted.length === 0) {
    return (
      <div
        className="text-center py-16 border border-dashed border-border rounded-xl bg-muted/20"
        data-ocid="admin.orders_empty_state"
      >
        <ShoppingBag className="w-12 h-12 mx-auto text-muted-foreground/40 mb-3" />
        <p className="font-semibold text-foreground mb-1">No orders yet</p>
        <p className="text-sm text-muted-foreground">
          Orders from customers will appear here
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {sorted.map((order, i) => (
        <OrderCard key={order.id} order={order} index={i + 1} />
      ))}
    </div>
  );
}

// ── Main AdminPage ─────────────────────────────────────────────────────────────

export default function AdminPage() {
  const navigate = useNavigate();
  const { profile } = useAuth();
  const { data: restaurantsPage, isLoading: restaurantsLoading } =
    useGetRestaurants(null);

  // Role guard — redirect non-owners
  useEffect(() => {
    if (profile && profile.role !== "restaurant_owner") {
      toast.error("Access denied. Restaurant owners only.");
      navigate("/", { replace: true });
    }
  }, [profile, navigate]);

  const ownerRestaurant = useMemo<RestaurantView | null>(() => {
    if (!restaurantsPage || !profile) return null;
    return (
      restaurantsPage.items.find(
        (r) => r.owner_id.toString() === profile.principal_id,
      ) ?? null
    );
  }, [restaurantsPage, profile]);

  if (!profile || profile.role !== "restaurant_owner") return null;

  return (
    <Layout>
      {/* Hero header */}
      <div className="gradient-navy text-primary-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-accent/20 flex items-center justify-center">
              <Store className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h1 className="font-display font-bold text-2xl text-primary-foreground">
                Restaurant Dashboard
              </h1>
              <p className="text-primary-foreground/60 text-sm mt-0.5">
                Manage your menu, orders, and restaurant settings
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Loading */}
        {restaurantsLoading && (
          <div
            className="flex items-center justify-center py-24 text-muted-foreground"
            data-ocid="admin.page_loading_state"
          >
            <div className="text-center space-y-3">
              <Store className="w-12 h-12 mx-auto opacity-30 animate-pulse" />
              <p>Loading your restaurant…</p>
            </div>
          </div>
        )}

        {/* Create restaurant */}
        {!restaurantsLoading && !ownerRestaurant && (
          <div
            className="max-w-2xl mx-auto"
            data-ocid="admin.create_restaurant_section"
          >
            <Card className="bg-card shadow-elevated border border-border rounded-2xl overflow-hidden">
              <div className="gradient-accent h-1.5" />
              <CardHeader className="pb-4 pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Store className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <CardTitle className="font-display text-lg leading-tight">
                      Create Your Restaurant
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      Fill in the details below to list your restaurant
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <RestaurantForm initial={defaultRestaurantForm()} />
              </CardContent>
            </Card>
          </div>
        )}

        {/* Dashboard — restaurant exists */}
        {!restaurantsLoading && ownerRestaurant && (
          <div className="space-y-6">
            {/* Restaurant info card + approval banner */}
            <Card className="bg-card shadow-subtle border border-border rounded-2xl overflow-hidden">
              {ownerRestaurant.is_approved ? (
                <div className="bg-emerald-500/10 border-b border-emerald-500/20 px-5 py-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span className="text-sm font-medium text-emerald-700">
                    Approved — Your restaurant is live and visible to customers
                  </span>
                </div>
              ) : (
                <div className="bg-amber-500/10 border-b border-amber-500/20 px-5 py-3 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span className="text-sm font-medium text-amber-700">
                    Pending Approval — Our team is reviewing your restaurant
                  </span>
                </div>
              )}
              <CardContent className="pt-5 pb-5">
                <div className="flex items-center gap-4">
                  {ownerRestaurant.image_url && (
                    <img
                      src={ownerRestaurant.image_url}
                      alt={ownerRestaurant.name}
                      className="w-16 h-16 rounded-xl object-cover flex-shrink-0 shadow-subtle"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <h2 className="font-display font-bold text-xl text-foreground leading-tight">
                      {ownerRestaurant.name}
                    </h2>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {ownerRestaurant.cuisine_type} ·{" "}
                      {Number(ownerRestaurant.delivery_time_mins)} min delivery
                      · Min ${ownerRestaurant.min_order}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                      {ownerRestaurant.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tabs */}
            <Tabs defaultValue="menu" className="space-y-5">
              <TabsList
                className="bg-muted/50 p-1 rounded-xl h-auto gap-0.5"
                data-ocid="admin.tabs"
              >
                <TabsTrigger
                  value="menu"
                  className="rounded-lg px-4 py-2 text-sm data-[state=active]:bg-card data-[state=active]:shadow-subtle"
                  data-ocid="admin.menu_tab"
                >
                  <ChefHat className="w-4 h-4 mr-2" />
                  Menu
                </TabsTrigger>
                <TabsTrigger
                  value="orders"
                  className="rounded-lg px-4 py-2 text-sm data-[state=active]:bg-card data-[state=active]:shadow-subtle"
                  data-ocid="admin.orders_tab"
                >
                  <Package className="w-4 h-4 mr-2" />
                  Orders
                </TabsTrigger>
                <TabsTrigger
                  value="settings"
                  className="rounded-lg px-4 py-2 text-sm data-[state=active]:bg-card data-[state=active]:shadow-subtle"
                  data-ocid="admin.settings_tab"
                >
                  <Store className="w-4 h-4 mr-2" />
                  Settings
                </TabsTrigger>
              </TabsList>

              <TabsContent value="menu" className="mt-0">
                <Card className="bg-card border border-border shadow-subtle rounded-2xl">
                  <CardContent className="pt-6">
                    <SectionHeader
                      icon={ChefHat}
                      title="Menu Management"
                      subtitle="Add, edit, and manage your dishes"
                    />
                    <MenuManagementTab restaurantId={ownerRestaurant.id} />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="orders" className="mt-0">
                <Card className="bg-card border border-border shadow-subtle rounded-2xl">
                  <CardContent className="pt-6">
                    <SectionHeader
                      icon={Package}
                      title="Incoming Orders"
                      subtitle="View and update the status of customer orders"
                    />
                    <IncomingOrdersTab restaurantId={ownerRestaurant.id} />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="settings" className="mt-0">
                <Card className="bg-card border border-border shadow-subtle rounded-2xl">
                  <CardContent className="pt-6">
                    <SectionHeader
                      icon={Store}
                      title="Restaurant Settings"
                      subtitle="Update your restaurant profile and information"
                    />
                    <div className="max-w-2xl">
                      <RestaurantForm
                        initial={defaultRestaurantForm(ownerRestaurant)}
                        restaurantId={ownerRestaurant.id}
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </Layout>
  );
}
