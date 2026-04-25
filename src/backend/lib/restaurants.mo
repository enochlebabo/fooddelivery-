import Map "mo:core/Map";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Types "../types/restaurants";
import Common "../types/common";

module {

  public func createRestaurant(
    restaurants : Map.Map<Common.RestaurantId, Types.Restaurant>,
    caller : Principal,
    req : Types.CreateRestaurantRequest,
  ) : Types.RestaurantView {
    let id = "r" # debug_show(restaurants.size() + 1);
    let restaurant : Types.Restaurant = {
      id;
      var name = req.name;
      var cuisine_type = req.cuisine_type;
      var description = req.description;
      var rating = 0.0;
      var delivery_time_mins = req.delivery_time_mins;
      var min_order = req.min_order;
      var image_url = req.image_url;
      owner_id = caller;
      var is_approved = false;
      created_at = Time.now();
    };
    restaurants.add(id, restaurant);
    toView(restaurant);
  };

  public func updateRestaurant(
    restaurants : Map.Map<Common.RestaurantId, Types.Restaurant>,
    caller : Principal,
    req : Types.UpdateRestaurantRequest,
  ) : Types.RestaurantView {
    let restaurant = switch (restaurants.get(req.id)) {
      case (?r) { r };
      case null { Runtime.trap("Restaurant not found") };
    };
    if (restaurant.owner_id != caller) {
      Runtime.trap("Unauthorized: only owner can update restaurant");
    };
    restaurant.name := req.name;
    restaurant.cuisine_type := req.cuisine_type;
    restaurant.description := req.description;
    restaurant.delivery_time_mins := req.delivery_time_mins;
    restaurant.min_order := req.min_order;
    restaurant.image_url := req.image_url;
    toView(restaurant);
  };

  public func getRestaurant(
    restaurants : Map.Map<Common.RestaurantId, Types.Restaurant>,
    id : Common.RestaurantId,
  ) : ?Types.RestaurantView {
    switch (restaurants.get(id)) {
      case (?r) { ?toView(r) };
      case null { null };
    };
  };

  public func getRestaurants(
    restaurants : Map.Map<Common.RestaurantId, Types.Restaurant>,
    cuisine_filter : ?Text,
    page : Common.PageRequest,
  ) : Types.RestaurantsPage {
    let all = restaurants.values()
      .filter(func(r) { r.is_approved })
      .filter(func(r) {
        switch (cuisine_filter) {
          case null { true };
          case (?c) { r.cuisine_type == c };
        };
      });
    let allArr = all.toArray();
    let total = allArr.size();
    let sliced = allArr.sliceToArray(page.offset.toInt(), (page.offset + page.limit).toInt());
    let items = sliced.map(func(r : Types.Restaurant) : Types.RestaurantView { toView(r) });
    { items; total; offset = page.offset };
  };

  public func approveRestaurant(
    restaurants : Map.Map<Common.RestaurantId, Types.Restaurant>,
    id : Common.RestaurantId,
  ) {
    let restaurant = switch (restaurants.get(id)) {
      case (?r) { r };
      case null { Runtime.trap("Restaurant not found") };
    };
    restaurant.is_approved := true;
  };

  public func addMenuItem(
    menuItems : Map.Map<Common.MenuItemId, Types.MenuItem>,
    caller : Principal,
    restaurants : Map.Map<Common.RestaurantId, Types.Restaurant>,
    req : Types.AddMenuItemRequest,
  ) : Types.MenuItemView {
    let restaurant = switch (restaurants.get(req.restaurant_id)) {
      case (?r) { r };
      case null { Runtime.trap("Restaurant not found") };
    };
    if (restaurant.owner_id != caller) {
      Runtime.trap("Unauthorized: only owner can add menu items");
    };
    let id = "mi" # debug_show(menuItems.size() + 1);
    let item : Types.MenuItem = {
      id;
      restaurant_id = req.restaurant_id;
      var name = req.name;
      var description = req.description;
      var price = req.price;
      var category = req.category;
      var image_url = req.image_url;
      var is_available = true;
    };
    menuItems.add(id, item);
    menuItemToView(item);
  };

  public func updateMenuItem(
    menuItems : Map.Map<Common.MenuItemId, Types.MenuItem>,
    caller : Principal,
    restaurants : Map.Map<Common.RestaurantId, Types.Restaurant>,
    req : Types.UpdateMenuItemRequest,
  ) : Types.MenuItemView {
    let item = switch (menuItems.get(req.id)) {
      case (?i) { i };
      case null { Runtime.trap("Menu item not found") };
    };
    let restaurant = switch (restaurants.get(item.restaurant_id)) {
      case (?r) { r };
      case null { Runtime.trap("Restaurant not found") };
    };
    if (restaurant.owner_id != caller) {
      Runtime.trap("Unauthorized: only owner can update menu items");
    };
    item.name := req.name;
    item.description := req.description;
    item.price := req.price;
    item.category := req.category;
    item.image_url := req.image_url;
    item.is_available := req.is_available;
    menuItemToView(item);
  };

  public func getMenuItems(
    menuItems : Map.Map<Common.MenuItemId, Types.MenuItem>,
    restaurant_id : Common.RestaurantId,
  ) : [Types.MenuItemView] {
    menuItems.values()
      .filter(func(i) { i.restaurant_id == restaurant_id and i.is_available })
      .map<Types.MenuItem, Types.MenuItemView>(func(i) { menuItemToView(i) })
      .toArray();
  };

  public func toView(restaurant : Types.Restaurant) : Types.RestaurantView {
    {
      id = restaurant.id;
      name = restaurant.name;
      cuisine_type = restaurant.cuisine_type;
      description = restaurant.description;
      rating = restaurant.rating;
      delivery_time_mins = restaurant.delivery_time_mins;
      min_order = restaurant.min_order;
      image_url = restaurant.image_url;
      owner_id = restaurant.owner_id;
      is_approved = restaurant.is_approved;
      created_at = restaurant.created_at;
    };
  };

  public func menuItemToView(item : Types.MenuItem) : Types.MenuItemView {
    {
      id = item.id;
      restaurant_id = item.restaurant_id;
      name = item.name;
      description = item.description;
      price = item.price;
      category = item.category;
      image_url = item.image_url;
      is_available = item.is_available;
    };
  };

  func addSeedRestaurant(
    restaurants : Map.Map<Common.RestaurantId, Types.Restaurant>,
    menuItems : Map.Map<Common.MenuItemId, Types.MenuItem>,
    rid : Common.RestaurantId,
    name : Text,
    cuisine : Text,
    description : Text,
    rating : Float,
    delivery : Nat,
    minOrder : Float,
    imageUrl : Text,
    items : [(Text, Text, Float, Text, Text)],
  ) {
    let restaurant : Types.Restaurant = {
      id = rid;
      var name;
      var cuisine_type = cuisine;
      var description;
      var rating;
      var delivery_time_mins = delivery;
      var min_order = minOrder;
      var image_url = imageUrl;
      owner_id = Principal.fromText("aaaaa-aa");
      var is_approved = true;
      created_at = 0;
    };
    restaurants.add(rid, restaurant);
    for ((iname, idesc, iprice, icat, iimg) in items.vals()) {
      let mid = "seed-mi-" # debug_show(menuItems.size() + 1);
      let item : Types.MenuItem = {
        id = mid;
        restaurant_id = rid;
        var name = iname;
        var description = idesc;
        var price = iprice;
        var category = icat;
        var image_url = iimg;
        var is_available = true;
      };
      menuItems.add(mid, item);
    };
  };

  public func seedSampleRestaurants(
    restaurants : Map.Map<Common.RestaurantId, Types.Restaurant>,
    menuItems : Map.Map<Common.MenuItemId, Types.MenuItem>,
  ) {
    // Only seed if empty
    if (restaurants.size() > 0) { return };

    // 1. Pizza Palace
    addSeedRestaurant(
      restaurants, menuItems,
      "seed-r1",
      "Pizza Palace",
      "Pizza",
      "Artisan wood-fired pizzas with premium Italian ingredients",
      4.8,
      25,
      12.0,
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800",
      [
        ("Margherita", "San Marzano tomato, fresh mozzarella, basil", 14.99, "Mains", "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400"),
        ("Pepperoni Feast", "Double pepperoni, mozzarella, tomato sauce", 16.99, "Mains", "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400"),
        ("BBQ Chicken", "Grilled chicken, BBQ sauce, red onion, cheddar", 17.99, "Mains", "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400"),
        ("Truffle Mushroom", "Wild mushrooms, truffle oil, parmesan, arugula", 19.99, "Mains", "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400"),
        ("Garlic Bread", "Stone-baked ciabatta, roasted garlic butter, herbs", 5.99, "Starters", "https://images.unsplash.com/photo-1619531040576-f9416740661a?w=400"),
        ("Tiramisu", "Classic Italian dessert with mascarpone and espresso", 7.99, "Desserts", "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400"),
        ("Sparkling Water", "500ml chilled sparkling mineral water", 2.49, "Drinks", "https://images.unsplash.com/photo-1546171753-97d7676e4602?w=400"),
        ("Craft Cola", "House-made cola with natural cane sugar", 3.49, "Drinks", "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400"),
      ],
    );

    // 2. Sakura Sushi
    addSeedRestaurant(
      restaurants, menuItems,
      "seed-r2",
      "Sakura Sushi",
      "Sushi",
      "Premium omakase-style sushi with fresh daily catches",
      4.9,
      35,
      20.0,
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800",
      [
        ("Salmon Nigiri (6pc)", "Premium Atlantic salmon on seasoned rice", 15.99, "Mains", "https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=400"),
        ("Dragon Roll", "Shrimp tempura, cucumber, avocado, unagi sauce", 18.99, "Mains", "https://images.unsplash.com/photo-1562802378-063ec186a863?w=400"),
        ("Spicy Tuna Roll", "Fresh tuna, sriracha mayo, sesame, cucumber", 16.99, "Mains", "https://images.unsplash.com/photo-1617196034099-1f7dbb8e9d2e?w=400"),
        ("Edamame", "Salted steamed edamame pods", 5.99, "Starters", "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400"),
        ("Miso Soup", "Traditional dashi broth with tofu, wakame, green onion", 4.49, "Starters", "https://images.unsplash.com/photo-1547592180-85f173990554?w=400"),
        ("Mochi Ice Cream (3pc)", "Green tea, strawberry and mango mochi", 8.99, "Desserts", "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400"),
        ("Japanese Green Tea", "Premium sencha served hot or cold", 3.99, "Drinks", "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400"),
        ("Sake (200ml)", "Cold junmai sake", 9.99, "Drinks", "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400"),
      ],
    );

    // 3. The Burger Lab
    addSeedRestaurant(
      restaurants, menuItems,
      "seed-r3",
      "The Burger Lab",
      "Burgers",
      "Craft smash burgers with locally sourced beef and brioche buns",
      4.6,
      20,
      10.0,
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
      [
        ("Classic Smash", "Double smash patty, American cheese, pickles, special sauce", 13.99, "Mains", "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400"),
        ("Truffle Deluxe", "Wagyu beef, truffle aioli, caramelised onions, gruyere", 18.99, "Mains", "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400"),
        ("Crispy Chicken Burger", "Buttermilk fried chicken, slaw, jalapeño mayo", 15.99, "Mains", "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400"),
        ("Loaded Fries", "Crispy fries, cheddar sauce, bacon bits, chives", 8.99, "Starters", "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400"),
        ("Onion Rings", "Beer-battered onion rings with chipotle dip", 6.99, "Starters", "https://images.unsplash.com/photo-1639024471283-03518883512d?w=400"),
        ("Oreo Milkshake", "Thick creamy milkshake with crushed Oreo cookies", 7.99, "Desserts", "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400"),
        ("Craft Root Beer", "House-brewed root beer float", 4.49, "Drinks", "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=400"),
        ("Fresh Lemonade", "Hand-squeezed with mint and cane sugar", 3.99, "Drinks", "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400"),
      ],
    );

    // 4. Golden Dragon
    addSeedRestaurant(
      restaurants, menuItems,
      "seed-r4",
      "Golden Dragon",
      "Chinese",
      "Authentic Cantonese cuisine with dim sum and wok specialties",
      4.5,
      30,
      15.0,
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800",
      [
        ("Dim Sum Platter (12pc)", "Har gow, siu mai, char siu bao, and cheung fun", 18.99, "Starters", "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400"),
        ("Peking Duck (half)", "Crispy lacquered duck with pancakes, hoisin, cucumber", 34.99, "Mains", "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400"),
        ("Kung Pao Chicken", "Wok-fried chicken, peanuts, dried chillies, Sichuan pepper", 16.99, "Mains", "https://images.unsplash.com/photo-1604908177453-7462950a6a3b?w=400"),
        ("Beef Chow Mein", "Hand-pulled noodles, tender beef, beansprouts, soy", 15.99, "Mains", "https://images.unsplash.com/photo-1555126634-323283e090fa?w=400"),
        ("Sweet & Sour Pork", "Crispy pork, pineapple, peppers in house sauce", 15.99, "Mains", "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400"),
        ("Egg Tarts (4pc)", "Silky egg custard in flaky pastry shell", 6.99, "Desserts", "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400"),
        ("Jasmine Tea", "Fragrant loose-leaf jasmine tea pot", 4.49, "Drinks", "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400"),
        ("Lychee Juice", "Chilled premium lychee nectar", 3.49, "Drinks", "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400"),
      ],
    );

    // 5. Spice Garden
    addSeedRestaurant(
      restaurants, menuItems,
      "seed-r5",
      "Spice Garden",
      "Indian",
      "North Indian royal cuisine — slow-cooked curries and tandoor specialties",
      4.7,
      35,
      12.0,
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800",
      [
        ("Chicken Tikka Masala", "Tender tandoor chicken in rich tomato-cream masala", 17.99, "Mains", "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400"),
        ("Lamb Rogan Josh", "Slow-braised lamb in Kashmiri spice gravy", 19.99, "Mains", "https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=400"),
        ("Paneer Butter Masala", "Cottage cheese in velvety tomato-butter sauce", 15.99, "Mains", "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400"),
        ("Garlic Naan (3pc)", "Hand-stretched leavened bread with roasted garlic", 5.99, "Starters", "https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=400"),
        ("Samosa Chaat (4pc)", "Crispy samosas on chickpea, tamarind and mint chutney", 8.99, "Starters", "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400"),
        ("Gulab Jamun (4pc)", "Rose-scented milk dumplings in sugar syrup", 6.99, "Desserts", "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=400"),
        ("Mango Lassi", "Chilled yoghurt drink with Alphonso mango", 4.99, "Drinks", "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400"),
        ("Masala Chai", "Spiced milk tea with cardamom, ginger and cinnamon", 3.49, "Drinks", "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400"),
      ],
    );

    // 6. Sweet Tooth Creamery
    addSeedRestaurant(
      restaurants, menuItems,
      "seed-r6",
      "Sweet Tooth Creamery",
      "Desserts",
      "Artisan gelato, waffles and decadent desserts made from scratch",
      4.6,
      20,
      8.0,
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800",
      [
        ("Waffle Stack", "Belgian waffles, maple syrup, fresh berries, whipped cream", 12.99, "Mains", "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400"),
        ("Gelato Trio", "Three scoops of seasonal artisan gelato", 9.99, "Desserts", "https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?w=400"),
        ("Chocolate Lava Cake", "Warm dark chocolate fondant with vanilla gelato", 10.99, "Desserts", "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400"),
        ("Crème Brûlée", "Classic French vanilla custard with caramelised sugar", 9.49, "Desserts", "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400"),
        ("Churros (6pc)", "Crispy cinnamon churros with dark chocolate dipping sauce", 8.99, "Desserts", "https://images.unsplash.com/photo-1541592553160-82008b127ccb?w=400"),
        ("Affogato", "Double espresso shot over silky vanilla gelato", 7.49, "Drinks", "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400"),
        ("Salted Caramel Shake", "Thick milkshake with house salted caramel sauce", 7.99, "Drinks", "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400"),
        ("Fresh Strawberry Juice", "Cold-pressed seasonal strawberries", 4.49, "Drinks", "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400"),
      ],
    );

    // 7. Taco Libre
    addSeedRestaurant(
      restaurants, menuItems,
      "seed-r7",
      "Taco Libre",
      "Mexican",
      "Authentic street-style tacos and burritos with bold smoky flavours",
      4.4,
      25,
      10.0,
      "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800",
      [
        ("Carne Asada Tacos (3pc)", "Chargrilled beef, pico de gallo, guac, cilantro", 13.99, "Mains", "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400"),
        ("Chicken Burrito", "Grilled chicken, black beans, rice, cheese, sour cream", 14.99, "Mains", "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400"),
        ("Fish Tacos (3pc)", "Beer-battered cod, chipotle slaw, lime, radish", 15.99, "Mains", "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400"),
        ("Nachos Grande", "Tortilla chips, jalapeños, salsa, guac, sour cream, cheese", 10.99, "Starters", "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400"),
        ("Guacamole & Chips", "Fresh hand-smashed guacamole, corn tortilla chips", 7.99, "Starters", "https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=400"),
        ("Churros Bites (6pc)", "Mini churros with caramel and chocolate dips", 6.99, "Desserts", "https://images.unsplash.com/photo-1541592553160-82008b127ccb?w=400"),
        ("Horchata", "Creamy rice milk with cinnamon and vanilla", 3.99, "Drinks", "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400"),
        ("Margarita Mocktail", "Lime, agave, salt rim — alcohol-free", 4.99, "Drinks", "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400"),
      ],
    );
  };
};
