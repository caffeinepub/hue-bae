import List "mo:core/List";
import Map "mo:core/Map";

import CatalogTypes "types/catalog";
import CartTypes "types/cart";
import OrderTypes "types/orders";
import CommonTypes "types/common";

import CatalogApi "mixins/catalog-api";
import CartApi "mixins/cart-api";
import OrdersApi "mixins/orders-api";
import AdminApi "mixins/admin-api";
import CatalogLib "lib/catalog";
import Migration "migration";

(with migration = Migration.run)
actor {
  let products = List.empty<CatalogTypes.Product>();

  let carts = Map.empty<CommonTypes.SessionId, [CartTypes.CartItem]>();

  let orders = List.empty<OrderTypes.Order>();

  // Seed sample products on first run
  CatalogLib.seedProducts(products);

  include CatalogApi(products);
  include CartApi(carts);
  include OrdersApi(orders, carts, products);
  include AdminApi(orders);
};
