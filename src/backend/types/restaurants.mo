import Common "common";

module {
  public type Restaurant = {
    id : Common.RestaurantId;
    var name : Text;
    var cuisine_type : Text;
    var description : Text;
    var rating : Float;
    var delivery_time_mins : Nat;
    var min_order : Float;
    var image_url : Text;
    owner_id : Principal;
    var is_approved : Bool;
    created_at : Common.Timestamp;
  };

  // Shared (immutable) projection for API boundary
  public type RestaurantView = {
    id : Common.RestaurantId;
    name : Text;
    cuisine_type : Text;
    description : Text;
    rating : Float;
    delivery_time_mins : Nat;
    min_order : Float;
    image_url : Text;
    owner_id : Principal;
    is_approved : Bool;
    created_at : Common.Timestamp;
  };

  public type CreateRestaurantRequest = {
    name : Text;
    cuisine_type : Text;
    description : Text;
    delivery_time_mins : Nat;
    min_order : Float;
    image_url : Text;
  };

  public type UpdateRestaurantRequest = {
    id : Common.RestaurantId;
    name : Text;
    cuisine_type : Text;
    description : Text;
    delivery_time_mins : Nat;
    min_order : Float;
    image_url : Text;
  };

  public type MenuItem = {
    id : Common.MenuItemId;
    restaurant_id : Common.RestaurantId;
    var name : Text;
    var description : Text;
    var price : Float;
    var category : Text;
    var image_url : Text;
    var is_available : Bool;
  };

  // Shared (immutable) projection for API boundary
  public type MenuItemView = {
    id : Common.MenuItemId;
    restaurant_id : Common.RestaurantId;
    name : Text;
    description : Text;
    price : Float;
    category : Text;
    image_url : Text;
    is_available : Bool;
  };

  public type AddMenuItemRequest = {
    restaurant_id : Common.RestaurantId;
    name : Text;
    description : Text;
    price : Float;
    category : Text;
    image_url : Text;
  };

  public type UpdateMenuItemRequest = {
    id : Common.MenuItemId;
    restaurant_id : Common.RestaurantId;
    name : Text;
    description : Text;
    price : Float;
    category : Text;
    image_url : Text;
    is_available : Bool;
  };

  public type RestaurantsPage = {
    items : [RestaurantView];
    total : Nat;
    offset : Nat;
  };
};
