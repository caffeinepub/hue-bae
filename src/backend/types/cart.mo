import CommonTypes "common";

module {
  public type CartItem = {
    productId : CommonTypes.ProductId;
    quantity : Nat; // 1..10
  };

  public type Cart = {
    sessionId : CommonTypes.SessionId;
    items : [CartItem];
  };
};
