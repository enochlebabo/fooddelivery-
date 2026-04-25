import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface RegisterUserRequest {
    name: string;
    role: UserRole;
    email: string;
    location_lat: number;
    location_lng: number;
}
export type Timestamp = bigint;
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface UserView {
    name: string;
    role: UserRole;
    created_at: Timestamp;
    email: string;
    principal_id: Principal;
    location_lat: number;
    location_lng: number;
}
export interface OrderItem {
    name: string;
    quantity: bigint;
    price: number;
    item_id: MenuItemId;
}
export interface UpdateRestaurantRequest {
    id: RestaurantId;
    image_url: string;
    name: string;
    min_order: number;
    description: string;
    cuisine_type: string;
    delivery_time_mins: bigint;
}
export type RestaurantId = string;
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface RestaurantsPage {
    total: bigint;
    offset: bigint;
    items: Array<RestaurantView>;
}
export interface RestaurantView {
    id: RestaurantId;
    is_approved: boolean;
    image_url: string;
    name: string;
    min_order: number;
    description: string;
    created_at: Timestamp;
    owner_id: Principal;
    cuisine_type: string;
    rating: number;
    delivery_time_mins: bigint;
}
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export interface UpdateMenuItemRequest {
    id: MenuItemId;
    restaurant_id: RestaurantId;
    image_url: string;
    name: string;
    description: string;
    category: string;
    is_available: boolean;
    price: number;
}
export type MenuItemId = string;
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface MenuItemView {
    id: MenuItemId;
    restaurant_id: RestaurantId;
    image_url: string;
    name: string;
    description: string;
    category: string;
    is_available: boolean;
    price: number;
}
export interface CreateRestaurantRequest {
    image_url: string;
    name: string;
    min_order: number;
    description: string;
    cuisine_type: string;
    delivery_time_mins: bigint;
}
export interface UpdateUserRequest {
    name: string;
    email: string;
    location_lat: number;
    location_lng: number;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export interface CreateOrderRequest {
    restaurant_id: RestaurantId;
    total: number;
    items: Array<OrderItem>;
}
export interface AddMenuItemRequest {
    restaurant_id: RestaurantId;
    image_url: string;
    name: string;
    description: string;
    category: string;
    price: number;
}
export type OrderId = string;
export interface OrderView {
    id: OrderId;
    status: OrderStatus;
    restaurant_id: RestaurantId;
    total: number;
    stripe_payment_id: string;
    created_at: Timestamp;
    user_id: Principal;
    items: Array<OrderItem>;
}
export enum OrderStatus {
    preparing = "preparing",
    cancelled = "cancelled",
    pending = "pending",
    out_for_delivery = "out_for_delivery",
    delivered = "delivered",
    ready = "ready"
}
export enum UserRole {
    customer = "customer",
    restaurant_owner = "restaurant_owner"
}
export enum UserRole__1 {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addMenuItem(req: AddMenuItemRequest): Promise<MenuItemView>;
    approveRestaurant(id: RestaurantId): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole__1): Promise<void>;
    confirmStripePayment(order_id: OrderId, stripe_payment_id: string): Promise<void>;
    createCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    createOrder(req: CreateOrderRequest): Promise<OrderView>;
    createRestaurant(req: CreateRestaurantRequest): Promise<RestaurantView>;
    getCallerUser(): Promise<UserView | null>;
    getCallerUserRole(): Promise<UserRole__1>;
    getMenuItems(restaurant_id: RestaurantId): Promise<Array<MenuItemView>>;
    getOrders(): Promise<Array<OrderView>>;
    getRestaurant(id: RestaurantId): Promise<RestaurantView | null>;
    getRestaurantOrders(restaurant_id: RestaurantId): Promise<Array<OrderView>>;
    getRestaurants(cuisine_filter: string | null, offset: bigint, limit: bigint): Promise<RestaurantsPage>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    getUser(principal: Principal): Promise<UserView | null>;
    isCallerAdmin(): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    registerUser(req: RegisterUserRequest): Promise<UserView>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateMenuItem(req: UpdateMenuItemRequest): Promise<MenuItemView>;
    updateOrderStatus(order_id: OrderId, status: OrderStatus): Promise<OrderView>;
    updateRestaurant(req: UpdateRestaurantRequest): Promise<RestaurantView>;
    updateUser(req: UpdateUserRequest): Promise<UserView>;
}
