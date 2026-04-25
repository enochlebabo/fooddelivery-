import Common "common";

module {
  public type OrderStatus = {
    #pending;
    #preparing;
    #ready;
    #out_for_delivery;
    #delivered;
    #cancelled;
  };

  public type OrderItem = {
    item_id : Common.MenuItemId;
    name : Text;
    price : Float;
    quantity : Nat;
  };

  public type Order = {
    id : Common.OrderId;
    user_id : Principal;
    restaurant_id : Common.RestaurantId;
    items : [OrderItem];
    total : Float;
    var status : OrderStatus;
    created_at : Common.Timestamp;
    var stripe_payment_id : Text;
  };

  // Shared (immutable) projection for API boundary
  public type OrderView = {
    id : Common.OrderId;
    user_id : Principal;
    restaurant_id : Common.RestaurantId;
    items : [OrderItem];
    total : Float;
    status : OrderStatus;
    created_at : Common.Timestamp;
    stripe_payment_id : Text;
  };

  public type CreateOrderRequest = {
    restaurant_id : Common.RestaurantId;
    items : [OrderItem];
    total : Float;
  };
};
