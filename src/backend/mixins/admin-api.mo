import List "mo:core/List";
import OrderTypes "../types/orders";
import AdminTypes "../types/admin";
import CommonTypes "../types/common";
import AdminLib "../lib/admin";
import OrdersLib "../lib/orders";
import Runtime "mo:core/Runtime";

mixin (orders : List.List<OrderTypes.Order>) {
  public func adminLogin(username : Text, password : Text) : async AdminTypes.AdminLoginResult {
    AdminLib.login(username, password)
  };

  public query func adminListOrders(
    token : Text,
    status : ?OrderTypes.OrderStatus,
    orderNumber : ?Text,
    customerName : ?Text
  ) : async [OrderTypes.Order] {
    if (not AdminLib.validateSession(token)) {
      Runtime.trap("Unauthorized");
    };
    OrdersLib.filterOrders(orders, status, orderNumber, customerName)
  };

  public func adminUpdateOrderStatus(
    token : Text,
    id : CommonTypes.OrderId,
    newStatus : OrderTypes.OrderStatus
  ) : async Bool {
    if (not AdminLib.validateSession(token)) {
      Runtime.trap("Unauthorized");
    };
    OrdersLib.updateOrderStatus(orders, id, newStatus)
  };
};
