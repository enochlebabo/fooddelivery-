import Common "common";

module {
  public type UserRole = {
    #customer;
    #restaurant_owner;
  };

  public type User = {
    principal_id : Principal;
    var name : Text;
    var email : Text;
    var role : UserRole;
    var location_lat : Float;
    var location_lng : Float;
    created_at : Common.Timestamp;
  };

  // Shared (immutable) projection for API boundary
  public type UserView = {
    principal_id : Principal;
    name : Text;
    email : Text;
    role : UserRole;
    location_lat : Float;
    location_lng : Float;
    created_at : Common.Timestamp;
  };

  public type RegisterUserRequest = {
    name : Text;
    email : Text;
    role : UserRole;
    location_lat : Float;
    location_lng : Float;
  };

  public type UpdateUserRequest = {
    name : Text;
    email : Text;
    location_lat : Float;
    location_lng : Float;
  };
};
