import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import UserLib "../lib/users";
import Types "../types/users";

mixin (
  accessControlState : AccessControl.AccessControlState,
  users : Map.Map<Principal, Types.User>,
) {
  public shared ({ caller }) func registerUser(req : Types.RegisterUserRequest) : async Types.UserView {
    if (caller.isAnonymous()) {
      Runtime.trap("Must be authenticated to register");
    };
    UserLib.registerUser(users, caller, req);
  };

  public query ({ caller }) func getUser(principal : Principal) : async ?Types.UserView {
    UserLib.getUser(users, principal);
  };

  public query ({ caller }) func getCallerUser() : async ?Types.UserView {
    UserLib.getUser(users, caller);
  };

  public shared ({ caller }) func updateUser(req : Types.UpdateUserRequest) : async Types.UserView {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to update user");
    };
    UserLib.updateUser(users, caller, req);
  };
};
