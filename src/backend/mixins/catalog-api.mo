import List "mo:core/List";
import CatalogTypes "../types/catalog";
import CommonTypes "../types/common";
import CatalogLib "../lib/catalog";

mixin (
  products : List.List<CatalogTypes.Product>
) {
  public query func listProducts() : async [CatalogTypes.Product] {
    CatalogLib.listProducts(products)
  };

  public query func getProduct(id : CommonTypes.ProductId) : async ?CatalogTypes.Product {
    CatalogLib.getProduct(products, id)
  };

  public query func searchProducts(keyword : Text) : async [CatalogTypes.Product] {
    CatalogLib.searchProducts(products, keyword)
  };

  public query func filterProducts(
    colorHex : ?Text,
    minPrice : ?Nat,
    maxPrice : ?Nat
  ) : async [CatalogTypes.Product] {
    CatalogLib.filterProducts(products, colorHex, minPrice, maxPrice)
  };
};
