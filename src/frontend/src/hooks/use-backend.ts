import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  type AddMenuItemRequest,
  type CreateOrderRequest,
  type CreateRestaurantRequest,
  OrderStatus,
  type RegisterUserRequest,
  type ShoppingItem,
  type UpdateMenuItemRequest,
  type UpdateRestaurantRequest,
  type UpdateUserRequest,
  createActor,
} from "../backend";

export { OrderStatus };

function useBackendActor() {
  return useActor(createActor);
}

// ── Auth / User ────────────────────────────────────────────────────────────────

export function useGetCurrentUser() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUser();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRegisterUser() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: RegisterUserRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.registerUser(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["currentUser"] });
    },
  });
}

export function useUpdateUser() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: UpdateUserRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateUser(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["currentUser"] });
    },
  });
}

// ── Restaurants ────────────────────────────────────────────────────────────────

export function useGetRestaurants(cuisineFilter: string | null = null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["restaurants", cuisineFilter],
    queryFn: async () => {
      if (!actor) return { items: [], total: BigInt(0), offset: BigInt(0) };
      return actor.getRestaurants(cuisineFilter, BigInt(0), BigInt(50));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetRestaurant(id: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["restaurant", id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getRestaurant(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useCreateRestaurant() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateRestaurantRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.createRestaurant(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["restaurants"] });
    },
  });
}

export function useUpdateRestaurant() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: UpdateRestaurantRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateRestaurant(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["restaurants"] });
    },
  });
}

export function useApproveRestaurant() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.approveRestaurant(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["restaurants"] });
    },
  });
}

// ── Menu Items ─────────────────────────────────────────────────────────────────

export function useGetMenuItems(restaurantId: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["menuItems", restaurantId],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMenuItems(restaurantId);
    },
    enabled: !!actor && !isFetching && !!restaurantId,
  });
}

export function useAddMenuItem() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: AddMenuItemRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.addMenuItem(req);
    },
    onSuccess: (_data, req) => {
      qc.invalidateQueries({ queryKey: ["menuItems", req.restaurant_id] });
    },
  });
}

export function useUpdateMenuItem() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: UpdateMenuItemRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateMenuItem(req);
    },
    onSuccess: (_data, req) => {
      qc.invalidateQueries({ queryKey: ["menuItems", req.restaurant_id] });
    },
  });
}

// ── Orders ─────────────────────────────────────────────────────────────────────

export function useGetOrders() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getOrders();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetRestaurantOrders(restaurantId: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["restaurantOrders", restaurantId],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRestaurantOrders(restaurantId);
    },
    enabled: !!actor && !isFetching && !!restaurantId,
  });
}

export function useCreateOrder() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateOrderRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.createOrder(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}

export function useUpdateOrderStatus() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      orderId,
      status,
    }: { orderId: string; status: OrderStatus }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateOrderStatus(orderId, status);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["orders"] });
      qc.invalidateQueries({ queryKey: ["restaurantOrders"] });
    },
  });
}

// ── Stripe ─────────────────────────────────────────────────────────────────────

export function useCreateCheckoutSession() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: async ({
      items,
      successUrl,
      cancelUrl,
    }: {
      items: Array<ShoppingItem>;
      successUrl: string;
      cancelUrl: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.createCheckoutSession(items, successUrl, cancelUrl);
    },
  });
}

export function useGetStripeSessionStatus(sessionId: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["stripeSession", sessionId],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getStripeSessionStatus(sessionId);
    },
    enabled: !!actor && !isFetching && !!sessionId,
    refetchInterval: 3000,
  });
}

export function useIsStripeConfigured() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["stripeConfigured"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isStripeConfigured();
    },
    enabled: !!actor && !isFetching,
  });
}
