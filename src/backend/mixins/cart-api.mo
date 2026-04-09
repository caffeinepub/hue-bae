import Map "mo:core/Map";
import CartTypes "../types/cart";
import CommonTypes "../types/common";
import CartLib "../lib/cart";

mixin (
  carts : Map.Map<CommonTypes.SessionId, [CartTypes.CartItem]>
) {
  public query func getCart(sessionId : CommonTypes.SessionId) : async CartTypes.Cart {
    CartLib.getCart(carts, sessionId)
  };

  public func addToCart(
    sessionId : CommonTypes.SessionId,
    productId : CommonTypes.ProductId,
    quantity : Nat
  ) : async () {
    CartLib.addToCart(carts, sessionId, productId, quantity)
  };

  public func updateCartItem(
    sessionId : CommonTypes.SessionId,
    productId : CommonTypes.ProductId,
    quantity : Nat
  ) : async () {
    CartLib.updateCartItem(carts, sessionId, productId, quantity)
  };

  public func removeFromCart(
    sessionId : CommonTypes.SessionId,
    productId : CommonTypes.ProductId
  ) : async () {
    CartLib.removeFromCart(carts, sessionId, productId)
  };

  public func clearCart(sessionId : CommonTypes.SessionId) : async () {
    CartLib.clearCart(carts, sessionId)
  };
};
