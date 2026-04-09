import CommonTypes "common";

module {
  public type OrderStatus = {
    #pending;
    #ready;
    #delivered;
  };

  public type OrderItem = {
    productId : CommonTypes.ProductId;
    productName : Text;
    price : Nat;
    quantity : Nat;
  };

  public type Order = {
    id : CommonTypes.OrderId;
    orderNumber : Text;
    customerName : Text;
    email : Text;
    phone : Text;
    deliveryLocation : Text;
    specialInstructions : ?Text;
    items : [OrderItem];
    status : OrderStatus;
    deliveryEstimate : Text; // e.g. "1-2 days"
    createdAt : CommonTypes.Timestamp;
  };

  public type PlaceOrderRequest = {
    sessionId : CommonTypes.SessionId;
    customerName : Text;
    email : Text;
    phone : Text;
    deliveryLocation : Text;
    specialInstructions : ?Text;
  };
};
