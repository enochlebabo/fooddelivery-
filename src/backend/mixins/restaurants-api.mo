import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import RestaurantLib "../lib/restaurants";
import RestaurantTypes "../types/restaurants";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  restaurants : Map.Map<Common.RestaurantId, RestaurantTypes.Restaurant>,
  menuItems : Map.Map<Common.MenuItemId, RestaurantTypes.MenuItem>,
) {
  public query func getRestaurants(cuisine_filter : ?Text, offset : Nat, limit : Nat) : async RestaurantTypes.RestaurantsPage {
    RestaurantLib.getRestaurants(restaurants, cuisine_filter, { offset; limit });
  };

  public query func getRestaurant(id : Common.RestaurantId) : async ?RestaurantTypes.RestaurantView {
    RestaurantLib.getRestaurant(restaurants, id);
  };

  public query func getMenuItems(restaurant_id : Common.RestaurantId) : async [RestaurantTypes.MenuItemView] {
    RestaurantLib.getMenuItems(menuItems, restaurant_id);
  };

  public shared ({ caller }) func createRestaurant(req : RestaurantTypes.CreateRestaurantRequest) : async RestaurantTypes.RestaurantView {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to create a restaurant");
    };
    RestaurantLib.createRestaurant(restaurants, caller, req);
  };

  public shared ({ caller }) func updateRestaurant(req : RestaurantTypes.UpdateRestaurantRequest) : async RestaurantTypes.RestaurantView {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to update a restaurant");
    };
    RestaurantLib.updateRestaurant(restaurants, caller, req);
  };

  public shared ({ caller }) func approveRestaurant(id : Common.RestaurantId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can approve restaurants");
    };
    RestaurantLib.approveRestaurant(restaurants, id);
  };

  public shared ({ caller }) func addMenuItem(req : RestaurantTypes.AddMenuItemRequest) : async RestaurantTypes.MenuItemView {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to add menu items");
    };
    RestaurantLib.addMenuItem(menuItems, caller, restaurants, req);
  };

  public shared ({ caller }) func updateMenuItem(req : RestaurantTypes.UpdateMenuItemRequest) : async RestaurantTypes.MenuItemView {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to update menu items");
    };
    RestaurantLib.updateMenuItem(menuItems, caller, restaurants, req);
  };
};
