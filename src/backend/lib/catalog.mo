import List "mo:core/List";
import Array "mo:core/Array";
import Types "../types/catalog";
import CommonTypes "../types/common";

module {
  public func listProducts(
    products : List.List<Types.Product>
  ) : [Types.Product] {
    products.toArray()
  };

  public func getProduct(
    products : List.List<Types.Product>,
    id : CommonTypes.ProductId
  ) : ?Types.Product {
    products.find(func(p) { p.id == id })
  };

  public func searchProducts(
    products : List.List<Types.Product>,
    keyword : Text
  ) : [Types.Product] {
    let lower = keyword.toLower();
    products.filter(func(p) {
      p.name.toLower().contains(#text lower) or
      p.shortDescription.toLower().contains(#text lower) or
      p.fullDescription.toLower().contains(#text lower)
    }).toArray()
  };

  public func filterProducts(
    products : List.List<Types.Product>,
    colorHex : ?Text,
    minPrice : ?Nat,
    maxPrice : ?Nat
  ) : [Types.Product] {
    products.filter(func(p) {
      let colorMatch = switch (colorHex) {
        case null true;
        case (?c) p.colorHex.toLower() == c.toLower();
      };
      let minMatch = switch (minPrice) {
        case null true;
        case (?mn) p.price >= mn;
      };
      let maxMatch = switch (maxPrice) {
        case null true;
        case (?mx) p.price <= mx;
      };
      colorMatch and minMatch and maxMatch
    }).toArray()
  };

  public func addProduct(
    products : List.List<Types.Product>,
    nextId : Nat,
    name : Text,
    colorHex : Text,
    shortDescription : Text,
    fullDescription : Text,
    price : Nat
  ) : Types.Product {
    let product : Types.Product = {
      id = nextId;
      name;
      colorHex;
      shortDescription;
      fullDescription;
      price;
      inStock = true;
    };
    products.add(product);
    product
  };

  public func seedProducts(products : List.List<Types.Product>) {
    // Only seed if empty
    if (not products.isEmpty()) return;

    let seeds : [(Nat, Text, Text, Text, Text, Nat)] = [
      (1,  "Rose Petal",    "#E8647A", "A classic rosy pink that never goes out of style.",           "Inspired by fresh morning roses, this timeless rosy pink gives your nails a naturally feminine look. Long-wearing, chip-resistant formula.",                                                   300),
      (2,  "Midnight Glam", "#1A1A2E", "Deep midnight blue-black for bold evenings.",                 "Dark and mysterious, this deep midnight shade combines blue and black for a dramatic look perfect for evening events and bold statements.",                                                    300),
      (3,  "Coral Crush",   "#FF6B6B", "Vibrant coral-red that pops in any setting.",                 "Bright and energetic, this coral-red shade is perfect for summer days and tropical vibes. The ultra-shine formula lasts up to 10 days.",                                                      300),
      (4,  "Lilac Dream",   "#C8A2C8", "Soft lilac with a dreamy pastel finish.",                     "Delicate and romantic, this soft lilac pastel brings a whisper of purple to your nails. Ideal for weddings, brunches, and everyday elegance.",                                                300),
      (5,  "Golden Hour",   "#FFD700", "Shimmery gold for glamorous occasions.",                       "Catch every light with this luxe shimmery gold shade. Whether it is a special event or a bold everyday look, this gold commands attention.",                                                  300),
      (6,  "Mint Breeze",   "#98FF98", "Fresh mint green with a cool pastel finish.",                  "Light and refreshing, this mint green is like a cool summer breeze. Perfect for spring and summer manicures that feel clean and modern.",                                                      300),
      (7,  "Nude Affair",   "#E8C9A0", "Neutral nude beige for a polished everyday look.",            "Effortlessly sophisticated, this neutral nude-beige flatters all skin tones. The ideal everyday shade for a polished, professional appearance.",                                               300),
      (8,  "Berry Bliss",   "#8B0057", "Rich berry-plum for deep, luscious color.",                   "Indulgently deep, this rich berry-plum shade is perfect for autumn and winter. A bold yet refined color that transitions from day to night.",                                                  300),
      (9,  "Sky High",      "#87CEEB", "Airy sky blue for a carefree, breezy feel.",                  "Light and carefree, this airy sky blue reminds you of clear summer days. A playful yet refined shade perfect for any casual occasion.",                                                        300),
      (10, "Cherry Bomb",   "#DC143C", "Classic cherry red — always in fashion.",                     "The quintessential red that never loses its charm. This cherry red is bold, confident, and always in style. A must-have in every collection.",                                                300),
      (11, "Mocha Latte",   "#6F4E37", "Warm mocha brown for earthy sophistication.",                 "Rich and warm, this mocha brown brings earthiness and depth to your nails. Pairs beautifully with autumn wardrobes and cozy aesthetics.",                                                     300),
      (12, "Peach Fizz",    "#FFCBA4", "Sweet peachy nude with a warm glow.",                         "Soft and sweet, this peachy nude shade gives your nails a warm, healthy glow. Great for everyday wear or as a subtle accent.",                                                                300),
    ];

    for ((id, name, colorHex, shortDesc, fullDesc, price) in seeds.values()) {
      products.add({
        id;
        name;
        colorHex;
        shortDescription = shortDesc;
        fullDescription = fullDesc;
        price;
        inStock = true;
      });
    };
  };
};
