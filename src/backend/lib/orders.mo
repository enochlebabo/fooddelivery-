import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Types "../types/orders";
import Common "../types/common";

module {

  public func createOrder(
    orders : Map.Map<Common.OrderId, Types.Order>,
    caller : Principal,
    req : Types.CreateOrderRequest,
  ) : Types.OrderView {
    if (caller.isAnonymous()) {
      Runtime.trap("Anonymous principal cannot place orders");
    };
    let id = "order-" # debug_show(orders.size() + 1);
    let order : Types.Order = {
      id;
      user_id = caller;
      restaurant_id = req.restaurant_id;
      items = req.items;
      total = req.total;
      var status = #pending;
      created_at = Time.now();
      var stripe_payment_id = "";
    };
    orders.add(id, order);
    toView(order);
  };

  public func getOrders(
    orders : Map.Map<Common.OrderId, Types.Order>,
    user_id : Principal,
  ) : [Types.OrderView] {
    orders.values()
      .filter(func(o) { o.user_id == user_id })
      .map<Types.Order, Types.OrderView>(func(o) { toView(o) })
      .toArray();
  };

  public func getRestaurantOrders(
    orders : Map.Map<Common.OrderId, Types.Order>,
    restaurant_id : Common.RestaurantId,
  ) : [Types.OrderView] {
    orders.values()
      .filter(func(o) { o.restaurant_id == restaurant_id })
      .map<Types.Order, Types.OrderView>(func(o) { toView(o) })
      .toArray();
  };

  public func updateOrderStatus(
    orders : Map.Map<Common.OrderId, Types.Order>,
    _caller : Principal,
    order_id : Common.OrderId,
    status : Types.OrderStatus,
  ) : Types.OrderView {
    let order = switch (orders.get(order_id)) {
      case (?o) { o };
      case null { Runtime.trap("Order not found") };
    };
    // Caller must be either the user who placed the order or a restaurant owner
    // (ownership check for restaurant side is done in the mixin/api layer)
    order.status := status;
    toView(order);
  };

  public func confirmPayment(
    orders : Map.Map<Common.OrderId, Types.Order>,
    order_id : Common.OrderId,
    stripe_payment_id : Text,
  ) {
    let order = switch (orders.get(order_id)) {
      case (?o) { o };
      case null { Runtime.trap("Order not found") };
    };
    order.stripe_payment_id := stripe_payment_id;
    order.status := #preparing;
  };

  public func toView(order : Types.Order) : Types.OrderView {
    {
      id = order.id;
      user_id = order.user_id;
      restaurant_id = order.restaurant_id;
      items = order.items;
      total = order.total;
      status = order.status;
      created_at = order.created_at;
      stripe_payment_id = order.stripe_payment_id;
    };
  };
};
