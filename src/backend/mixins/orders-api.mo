import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import OrderLib "../lib/orders";
import OrderTypes "../types/orders";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  orders : Map.Map<Common.OrderId, OrderTypes.Order>,
) {
  public shared ({ caller }) func createOrder(req : OrderTypes.CreateOrderRequest) : async OrderTypes.OrderView {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to place orders");
    };
    OrderLib.createOrder(orders, caller, req);
  };

  public query ({ caller }) func getOrders() : async [OrderTypes.OrderView] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view orders");
    };
    OrderLib.getOrders(orders, caller);
  };

  public query ({ caller }) func getRestaurantOrders(restaurant_id : Common.RestaurantId) : async [OrderTypes.OrderView] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view restaurant orders");
    };
    OrderLib.getRestaurantOrders(orders, restaurant_id);
  };

  public shared ({ caller }) func updateOrderStatus(order_id : Common.OrderId, status : OrderTypes.OrderStatus) : async OrderTypes.OrderView {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to update order status");
    };
    OrderLib.updateOrderStatus(orders, caller, order_id, status);
  };

  public shared ({ caller }) func confirmStripePayment(order_id : Common.OrderId, stripe_payment_id : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to confirm payment");
    };
    OrderLib.confirmPayment(orders, order_id, stripe_payment_id);
  };
};
