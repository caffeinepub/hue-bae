import NewTypes "types/orders";
import List "mo:core/List";

module {
  // Old types defined inline (from .old/src/backend/types/orders.mo)
  type OldOrderStatus = {
    #pending;
    #ready;
    #delivered;
  };

  type OldOrderItem = {
    productId : Nat;
    productName : Text;
    price : Nat;
    quantity : Nat;
  };

  type OldOrder = {
    id : Nat;
    orderNumber : Text;
    customerName : Text;
    phone : Text;
    deliveryLocation : Text;
    specialInstructions : ?Text;
    items : [OldOrderItem];
    status : OldOrderStatus;
    deliveryEstimate : Text;
    createdAt : Int;
  };

  type OldActor = {
    orders : List.List<OldOrder>;
  };

  type NewActor = {
    orders : List.List<NewTypes.Order>;
  };

  public func run(old : OldActor) : NewActor {
    let orders = old.orders.map<OldOrder, NewTypes.Order>(
      func(o) {
        {
          o with
          email = "";
          status = o.status;
        };
      }
    );
    { orders };
  };
};
