export interface CartItem {
  restaurantId: string;
  itemId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}

export interface UserLocation {
  lat: number;
  lng: number;
}

export interface UserProfile {
  name: string;
  email: string;
  role: "customer" | "restaurant_owner";
  location_lat: number;
  location_lng: number;
  principal_id: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  principal: string | null;
  profile: UserProfile | null;
}

export interface RestaurantSummary {
  id: string;
  name: string;
  description: string;
  cuisine_type: string;
  image_url: string;
  rating: number;
  delivery_time_mins: number;
  min_order: number;
  is_approved: boolean;
}

export interface MenuItem {
  id: string;
  restaurant_id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  is_available: boolean;
}

export type OrderStatus =
  | "pending"
  | "preparing"
  | "ready"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export interface Order {
  id: string;
  restaurant_id: string;
  status: OrderStatus;
  total: number;
  created_at: bigint;
  items: Array<{
    name: string;
    quantity: bigint;
    price: number;
    item_id: string;
  }>;
}
