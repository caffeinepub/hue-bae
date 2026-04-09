module {
  public type Product = {
    id : Nat;
    name : Text;
    colorHex : Text;
    shortDescription : Text;
    fullDescription : Text;
    price : Nat; // in smallest unit (e.g. cents)
    inStock : Bool;
  };
};
