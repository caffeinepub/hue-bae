import Map "mo:core/Map";
import Array "mo:core/Array";
import CartTypes "../types/cart";
import CommonTypes "../types/common";

module {
  public func getCart(
    carts : Map.Map<CommonTypes.SessionId, [CartTypes.CartItem]>,
    sessionId : CommonTypes.SessionId
  ) : CartTypes.Cart {
    let items = switch (carts.get(sessionId)) {
      case (?i) i;
      case null [];
    };
    { sessionId; items }
  };

  public func addToCart(
    carts : Map.Map<CommonTypes.SessionId, [CartTypes.CartItem]>,
    sessionId : CommonTypes.SessionId,
    productId : CommonTypes.ProductId,
    quantity : Nat
  ) {
    let clampedQty = if (quantity < 1) 1 else if (quantity > 10) 10 else quantity;
    let existing = switch (carts.get(sessionId)) {
      case (?i) i;
      case null [];
    };
    let found = existing.find(func(item : CartTypes.CartItem) : Bool = item.productId == productId);
    let updated : [CartTypes.CartItem] = switch (found) {
      case (?existingItem) {
        let newQty = if (existingItem.quantity + clampedQty > 10) 10 else existingItem.quantity + clampedQty;
        existing.map<CartTypes.CartItem, CartTypes.CartItem>(func(item) {
          if (item.productId == productId) { { item with quantity = newQty } }
          else item
        })
      };
      case null {
        existing.concat([{ productId; quantity = clampedQty }])
      };
    };
    carts.add(sessionId, updated);
  };

  public func updateCartItem(
    carts : Map.Map<CommonTypes.SessionId, [CartTypes.CartItem]>,
    sessionId : CommonTypes.SessionId,
    productId : CommonTypes.ProductId,
    quantity : Nat
  ) {
    let clampedQty = if (quantity < 1) 1 else if (quantity > 10) 10 else quantity;
    let existing = switch (carts.get(sessionId)) {
      case (?i) i;
      case null [];
    };
    let updated = existing.map(func(item) {
      if (item.productId == productId) { { item with quantity = clampedQty } }
      else item
    });
    carts.add(sessionId, updated);
  };

  public func removeFromCart(
    carts : Map.Map<CommonTypes.SessionId, [CartTypes.CartItem]>,
    sessionId : CommonTypes.SessionId,
    productId : CommonTypes.ProductId
  ) {
    let existing = switch (carts.get(sessionId)) {
      case (?i) i;
      case null [];
    };
    let updated = existing.filter(func(item : CartTypes.CartItem) : Bool = item.productId != productId);
    carts.add(sessionId, updated);
  };

  public func clearCart(
    carts : Map.Map<CommonTypes.SessionId, [CartTypes.CartItem]>,
    sessionId : CommonTypes.SessionId
  ) {
    carts.add(sessionId, []);
  };
};
