import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import Stripe "mo:caffeineai-stripe/stripe";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import RestaurantLib "lib/restaurants";
import Common "types/common";
import UserTypes "types/users";
import RestaurantTypes "types/restaurants";
import OrderTypes "types/orders";
import UsersMixin "mixins/users-api";
import RestaurantsMixin "mixins/restaurants-api";
import OrdersMixin "mixins/orders-api";

actor {
  // Authorization state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Domain state
  let users = Map.empty<Principal, UserTypes.User>();
  let restaurants = Map.empty<Common.RestaurantId, RestaurantTypes.Restaurant>();
  let menuItems = Map.empty<Common.MenuItemId, RestaurantTypes.MenuItem>();
  let orders = Map.empty<Common.OrderId, OrderTypes.Order>();
  var stripeConfiguration : ?Stripe.StripeConfiguration = null;

  // Seed sample restaurants on first deploy (idempotent)
  RestaurantLib.seedSampleRestaurants(restaurants, menuItems);

  // Mixins
  include UsersMixin(accessControlState, users);
  include RestaurantsMixin(accessControlState, restaurants, menuItems);
  include OrdersMixin(accessControlState, orders);

  // Stripe functions — must live directly in the actor
  public query func isStripeConfigured() : async Bool {
    stripeConfiguration != null;
  };

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can configure Stripe");
    };
    stripeConfiguration := ?config;
  };

  func getStripeConfig() : Stripe.StripeConfiguration {
    switch (stripeConfiguration) {
      case (null) { Runtime.trap("Stripe is not configured") };
      case (?config) { config };
    };
  };

  public shared ({ caller }) func createCheckoutSession(
    items : [Stripe.ShoppingItem],
    successUrl : Text,
    cancelUrl : Text,
  ) : async Text {
    await Stripe.createCheckoutSession(getStripeConfig(), caller, items, successUrl, cancelUrl, transform);
  };

  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    await Stripe.getSessionStatus(getStripeConfig(), sessionId, transform);
  };

  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };
};
