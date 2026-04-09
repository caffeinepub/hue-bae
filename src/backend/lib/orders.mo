import List "mo:core/List";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import OrderTypes "../types/orders";
import CartTypes "../types/cart";
import CatalogTypes "../types/catalog";
import CommonTypes "../types/common";

module {
  public func estimateDelivery(location : Text) : Text {
    let lower = location.toLower();
    if (lower.contains(#text "nearby") or lower.contains(#text "close")) {
      "1-2 days"
    } else if (lower.contains(#text "medium") or lower.contains(#text "mid")) {
      "2-3 days"
    } else {
      "3-5 days"
    }
  };

  public func generateOrderNumber(id : CommonTypes.OrderId) : Text {
    let padded = if (id < 10) "000" # id.toText()
      else if (id < 100) "00" # id.toText()
      else if (id < 1000) "0" # id.toText()
      else id.toText();
    "HB-" # padded
  };

  public func placeOrder(
    orders : List.List<OrderTypes.Order>,
    carts : Map.Map<CommonTypes.SessionId, [CartTypes.CartItem]>,
    products : List.List<CatalogTypes.Product>,
    nextOrderId : Nat,
    req : OrderTypes.PlaceOrderRequest
  ) : OrderTypes.Order {
    let cartItems = switch (carts.get(req.sessionId)) {
      case (?items) items;
      case null [];
    };
    if (cartItems.size() == 0) {
      Runtime.trap("Cart is empty");
    };

    let orderItems = cartItems.filterMap(
      func(cartItem) {
        switch (products.find(func(p : CatalogTypes.Product) : Bool = p.id == cartItem.productId)) {
          case (?product) ?{
            productId = cartItem.productId;
            productName = product.name;
            price = product.price;
            quantity = cartItem.quantity;
          };
          case null null;
        }
      }
    );

    let order : OrderTypes.Order = {
      id = nextOrderId;
      orderNumber = generateOrderNumber(nextOrderId);
      customerName = req.customerName;
      email = req.email;
      phone = req.phone;
      deliveryLocation = req.deliveryLocation;
      specialInstructions = req.specialInstructions;
      items = orderItems;
      status = #pending;
      deliveryEstimate = estimateDelivery(req.deliveryLocation);
      createdAt = Time.now();
    };

    orders.add(order);
    // Clear cart after order
    carts.add(req.sessionId, []);
    order
  };

  public func getOrder(
    orders : List.List<OrderTypes.Order>,
    id : CommonTypes.OrderId
  ) : ?OrderTypes.Order {
    orders.find(func(o) { o.id == id })
  };

  public func listOrders(
    orders : List.List<OrderTypes.Order>
  ) : [OrderTypes.Order] {
    orders.toArray()
  };

  public func filterOrders(
    orders : List.List<OrderTypes.Order>,
    status : ?OrderTypes.OrderStatus,
    orderNumber : ?Text,
    customerName : ?Text
  ) : [OrderTypes.Order] {
    orders.filter(func(o) {
      let statusMatch = switch (status) {
        case null true;
        case (?s) o.status == s;
      };
      let orderNumMatch = switch (orderNumber) {
        case null true;
        case (?n) o.orderNumber.toLower().contains(#text (n.toLower()));
      };
      let nameMatch = switch (customerName) {
        case null true;
        case (?name) o.customerName.toLower().contains(#text (name.toLower()));
      };
      statusMatch and orderNumMatch and nameMatch
    }).toArray()
  };

  public func updateOrderStatus(
    orders : List.List<OrderTypes.Order>,
    id : CommonTypes.OrderId,
    newStatus : OrderTypes.OrderStatus
  ) : Bool {
    var found = false;
    orders.mapInPlace(func(o) {
      if (o.id == id) {
        found := true;
        { o with status = newStatus }
      } else o
    });
    found
  };
};
