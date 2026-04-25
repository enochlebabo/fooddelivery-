import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Types "../types/users";
import Common "../types/common";

module {
  public func registerUser(
    users : Map.Map<Principal, Types.User>,
    caller : Principal,
    req : Types.RegisterUserRequest,
  ) : Types.UserView {
    if (caller.isAnonymous()) {
      Runtime.trap("Anonymous principal cannot register");
    };
    let user : Types.User = {
      principal_id = caller;
      var name = req.name;
      var email = req.email;
      var role = req.role;
      var location_lat = req.location_lat;
      var location_lng = req.location_lng;
      created_at = Time.now();
    };
    users.add(caller, user);
    toView(user);
  };

  public func getUser(
    users : Map.Map<Principal, Types.User>,
    principal : Principal,
  ) : ?Types.UserView {
    switch (users.get(principal)) {
      case (?u) { ?toView(u) };
      case null { null };
    };
  };

  public func updateUser(
    users : Map.Map<Principal, Types.User>,
    caller : Principal,
    req : Types.UpdateUserRequest,
  ) : Types.UserView {
    let user = switch (users.get(caller)) {
      case (?u) { u };
      case null { Runtime.trap("User not found") };
    };
    user.name := req.name;
    user.email := req.email;
    user.location_lat := req.location_lat;
    user.location_lng := req.location_lng;
    toView(user);
  };

  public func toView(user : Types.User) : Types.UserView {
    {
      principal_id = user.principal_id;
      name = user.name;
      email = user.email;
      role = user.role;
      location_lat = user.location_lat;
      location_lng = user.location_lng;
      created_at = user.created_at;
    };
  };
};
