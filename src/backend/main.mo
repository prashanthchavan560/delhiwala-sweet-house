import Map "mo:core/Map";
import Nat "mo:core/Nat";



actor {
  type MenuItem = {
    name : Text;
    pricePerKg : Nat;
  };

  type ShopInfo = {
    name : Text;
    address : Text;
    hours : Text;
    tagline : Text;
    rating : Float;
  };

  let menuItems = Map.fromIter<Nat, MenuItem>(
    [(1, { name = "Kaju Katli"; pricePerKg = 1600 }), (2, { name = "Rasmalai"; pricePerKg = 760 }), (3, { name = "Motichoor Ladoo"; pricePerKg = 800 }), (4, { name = "Gulab Jamun"; pricePerKg = 720 })].values().enumerate().map<(Nat, MenuItem), (Nat, MenuItem)>(
      func((i, item)) { (i + 1, item) }
    )
  );

  public query ({ caller }) func getShopInfo() : async ShopInfo {
    {
      name = "Delhiwala Sweet House";
      address = "1-4-71/A, Captain Veera Raja Reddy Marg, Brindavan Colony, Habsiguda, Hyderabad, Telangana 500007";
      hours = "7am to 11pm daily";
      tagline = "A sweet tradition very hygienic and purity";
      rating = 4.2;
    };
  };

  public query ({ caller }) func getMenuItems() : async [MenuItem] {
    menuItems.values().toArray();
  };
};
