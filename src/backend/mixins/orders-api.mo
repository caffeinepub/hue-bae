import List "mo:core/List";
import Map "mo:core/Map";
import OrderTypes "../types/orders";
import CartTypes "../types/cart";
import CatalogTypes "../types/catalog";
import CommonTypes "../types/common";
import OrdersLib "../lib/orders";

mixin (
  orders : List.List<OrderTypes.Order>,
  carts : Map.Map<CommonTypes.SessionId, [CartTypes.CartItem]>,
  products : List.List<CatalogTypes.Product>
) {
  public func placeOrder(req : OrderTypes.PlaceOrderRequest) : async OrderTypes.Order {
    let nextId = orders.size() + 1;
    OrdersLib.placeOrder(orders, carts, products, nextId, req)
  };

  public query func getOrder(id : CommonTypes.OrderId) : async ?OrderTypes.Order {
    OrdersLib.getOrder(orders, id)
  };
};
