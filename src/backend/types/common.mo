module {
  public type Timestamp = Int;
  public type RestaurantId = Text;
  public type MenuItemId = Text;
  public type OrderId = Text;

  public type PageRequest = {
    offset : Nat;
    limit : Nat;
  };
};
