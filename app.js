// BiteCraft Gourmet Hub & Menu Analytics Logic

// 1. Core Dataset (100 Food Items)
const foodItems = [
  { id: 1, name: "Chicken Biryani", price: 249, image: "images/biryani.jpg" },
  { id: 2, name: "Mutton Biryani", price: 329, image: "images/mutton.jpg" },
  { id: 3, name: "Veg Biryani", price: 189, image: "images/veg-biryani.jpg" },
  { id: 4, name: "Paneer Butter Masala", price: 229, image: "images/paneer.jpg" },
  { id: 5, name: "Butter Chicken", price: 299, image: "images/butter-chicken.jpg" },
  { id: 6, name: "Chicken Fried Rice", price: 199, image: "images/fried-rice.jpg" },
  { id: 7, name: "Veg Fried Rice", price: 169, image: "images/veg-fried-rice.jpg" },
  { id: 8, name: "Chicken Noodles", price: 199, image: "images/noodles.jpg" },
  { id: 9, name: "Veg Noodles", price: 159, image: "images/veg-noodles.jpg" },
  { id: 10, name: "Hakka Noodles", price: 179, image: "images/hakka.jpg" },
  { id: 11, name: "Pizza Margherita", price: 249, image: "images/pizza1.jpg" },
  { id: 12, name: "Farmhouse Pizza", price: 349, image: "images/pizza2.jpg" },
  { id: 13, name: "Pepperoni Pizza", price: 399, image: "images/pizza3.jpg" },
  { id: 14, name: "Cheese Burst Pizza", price: 429, image: "images/pizza4.jpg" },
  { id: 15, name: "Veg Supreme Pizza", price: 379, image: "images/pizza5.jpg" },
  { id: 16, name: "Chicken Burger", price: 179, image: "images/burger1.jpg" },
  { id: 17, name: "Veg Burger", price: 129, image: "images/burger2.jpg" },
  { id: 18, name: "Double Cheese Burger", price: 229, image: "images/burger3.jpg" },
  { id: 19, name: "French Fries", price: 99, image: "images/fries.jpg" },
  { id: 20, name: "Peri Peri Fries", price: 129, image: "images/peri-fries.jpg" },
  { id: 21, name: "Chicken Wings", price: 249, image: "images/wings.jpg" },
  { id: 22, name: "Chicken Nuggets", price: 199, image: "images/nuggets.jpg" },
  { id: 23, name: "Grilled Chicken", price: 349, image: "images/grilled.jpg" },
  { id: 24, name: "Chicken Shawarma", price: 169, image: "images/shawarma.jpg" },
  { id: 25, name: "Chicken Roll", price: 149, image: "images/roll.jpg" },
  { id: 26, name: "Paneer Roll", price: 139, image: "images/paneer-roll.jpg" },
  { id: 27, name: "Egg Roll", price: 119, image: "images/egg-roll.jpg" },
  { id: 28, name: "Masala Dosa", price: 99, image: "images/dosa.jpg" },
  { id: 29, name: "Plain Dosa", price: 79, image: "images/plain-dosa.jpg" },
  { id: 30, name: "Onion Dosa", price: 119, image: "images/onion-dosa.jpg" },
  { id: 31, name: "Idli (2 pcs)", price: 59, image: "images/idli.jpg" },
  { id: 32, name: "Vada", price: 49, image: "images/vada.jpg" },
  { id: 33, name: "Poori Masala", price: 89, image: "images/poori.jpg" },
  { id: 34, name: "Pongal", price: 89, image: "images/pongal.jpg" },
  { id: 35, name: "Upma", price: 69, image: "images/upma.jpg" },
  { id: 36, name: "Parotta", price: 39, image: "images/parotta.jpg" },
  { id: 37, name: "Chicken Kothu Parotta", price: 189, image: "images/kothu.jpg" },
  { id: 38, name: "Veg Kothu Parotta", price: 149, image: "images/veg-kothu.jpg" },
  { id: 39, name: "Chapati (2 pcs)", price: 59, image: "images/chapati.jpg" },
  { id: 40, name: "Paneer Tikka", price: 249, image: "images/paneer-tikka.jpg" },
  { id: 41, name: "Chicken Tikka", price: 289, image: "images/chicken-tikka.jpg" },
  { id: 42, name: "Tandoori Chicken", price: 399, image: "images/tandoori.jpg" },
  { id: 43, name: "Fish Fry", price: 279, image: "images/fish-fry.jpg" },
  { id: 44, name: "Prawn Fry", price: 349, image: "images/prawn.jpg" },
  { id: 45, name: "Crab Masala", price: 449, image: "images/crab.jpg" },
  { id: 46, name: "Chicken Curry", price: 229, image: "images/chicken-curry.jpg" },
  { id: 47, name: "Mutton Curry", price: 329, image: "images/mutton-curry.jpg" },
  { id: 48, name: "Dal Fry", price: 149, image: "images/dal.jpg" },
  { id: 49, name: "Jeera Rice", price: 149, image: "images/jeera-rice.jpg" },
  { id: 50, name: "Steam Rice", price: 99, image: "images/rice.jpg" },
  { id: 51, name: "Sambar Rice", price: 129, image: "images/sambar-rice.jpg" },
  { id: 52, name: "Curd Rice", price: 99, image: "images/curd-rice.jpg" },
  { id: 53, name: "Lemon Rice", price: 109, image: "images/lemon-rice.jpg" },
  { id: 54, name: "Tomato Rice", price: 109, image: "images/tomato-rice.jpg" },
  { id: 55, name: "Veg Pulao", price: 169, image: "images/pulao.jpg" },
  { id: 56, name: "Mushroom Fried Rice", price: 189, image: "images/mushroom.jpg" },
  { id: 57, name: "Chilli Chicken", price: 249, image: "images/chilli.jpg" },
  { id: 58, name: "Gobi Manchurian", price: 179, image: "images/gobi.jpg" },
  { id: 59, name: "Paneer Manchurian", price: 199, image: "images/paneer-manchurian.jpg" },
  { id: 60, name: "Spring Rolls", price: 159, image: "images/spring-roll.jpg" },
  { id: 61, name: "Samosa", price: 25, image: "images/samosa.jpg" },
  { id: 62, name: "Pav Bhaji", price: 149, image: "images/pav-bhaji.jpg" },
  { id: 63, name: "Chole Bhature", price: 159, image: "images/chole.jpg" },
  { id: 64, name: "Rajma Rice", price: 169, image: "images/rajma.jpg" },
  { id: 65, name: "Aloo Paratha", price: 99, image: "images/paratha.jpg" },
  { id: 66, name: "Paneer Paratha", price: 129, image: "images/paneer-paratha.jpg" },
  { id: 67, name: "Cheese Sandwich", price: 119, image: "images/sandwich.jpg" },
  { id: 68, name: "Veg Sandwich", price: 99, image: "images/veg-sandwich.jpg" },
  { id: 69, name: "Chicken Sandwich", price: 149, image: "images/chicken-sandwich.jpg" },
  { id: 70, name: "Club Sandwich", price: 199, image: "images/club.jpg" },
  { id: 71, name: "Chocolate Cake", price: 199, image: "images/cake.jpg" },
  { id: 72, name: "Black Forest Cake", price: 249, image: "images/blackforest.jpg" },
  { id: 73, name: "Brownie", price: 129, image: "images/brownie.jpg" },
  { id: 74, name: "Ice Cream", price: 99, image: "images/icecream.jpg" },
  { id: 75, name: "Vanilla Shake", price: 129, image: "images/vanilla.jpg" },
  { id: 76, name: "Chocolate Shake", price: 149, image: "images/choco-shake.jpg" },
  { id: 77, name: "Mango Shake", price: 139, image: "images/mango.jpg" },
  { id: 78, name: "Strawberry Shake", price: 149, image: "images/strawberry.jpg" },
  { id: 79, name: "Cold Coffee", price: 159, image: "images/cold-coffee.jpg" },
  { id: 80, name: "Hot Coffee", price: 99, image: "images/coffee.jpg" },
  { id: 81, name: "Tea", price: 30, image: "images/tea.jpg" },
  { id: 82, name: "Masala Tea", price: 40, image: "images/masala-tea.jpg" },
  { id: 83, name: "Green Tea", price: 60, image: "images/green-tea.jpg" },
  { id: 84, name: "Fresh Lime Juice", price: 79, image: "images/lime.jpg" },
  { id: 85, name: "Orange Juice", price: 99, image: "images/orange.jpg" },
  { id: 86, name: "Watermelon Juice", price: 89, image: "images/watermelon.jpg" },
  { id: 87, name: "Apple Juice", price: 119, image: "images/apple.jpg" },
  { id: 88, name: "Mojito", price: 149, image: "images/mojito.jpg" },
  { id: 89, name: "Soft Drink", price: 60, image: "images/softdrink.jpg" },
  { id: 90, name: "Mineral Water", price: 20, image: "images/water.jpg" },
  { id: 91, name: "Chicken Momos", price: 149, image: "images/momos1.jpg" },
  { id: 92, name: "Veg Momos", price: 129, image: "images/momos2.jpg" },
  { id: 93, name: "Steamed Momos", price: 139, image: "images/momos3.jpg" },
  { id: 94, name: "Fried Momos", price: 159, image: "images/momos4.jpg" },
  { id: 95, name: "Chicken Pasta", price: 229, image: "images/pasta1.jpg" },
  { id: 96, name: "White Sauce Pasta", price: 199, image: "images/pasta2.jpg" },
  { id: 97, name: "Red Sauce Pasta", price: 189, image: "images/pasta3.jpg" },
  { id: 98, name: "Mac & Cheese", price: 219, image: "images/mac.jpg" },
  { id: 99, name: "Caesar Salad", price: 179, image: "images/salad.jpg" },
  { id: 100, name: "Fruit Salad", price: 149, image: "images/fruit-salad.jpg" }
];

// State Management
let enrichedFoodItems = [];
let cart = [];
let currentCategoryFilter = "all";
let currentDietFilter = "all";
let currentSearchQuery = "";
let currentSortOption = "recommended";
let appliedPromoCode = "";
let activeTheme = "dark";

// Data Table Sorting State
let tableSortKey = "id";
let tableSortAscending = true;
let tableCategoryFilter = "all";
let tableSearchQuery = "";

// Chart.js instances (saved globally to destroy/re-create on refresh)
let catPriceChartInstance = null;
let dietSplitChartInstance = null;
let priceBracketChartInstance = null;

// Emojis mapping database based on name matching
function getItemEmoji(name) {
  const n = name.toLowerCase();
  if (n.includes("biryani")) return "🍛";
  if (n.includes("pizza")) return "🍕";
  if (n.includes("burger")) return "🍔";
  if (n.includes("pasta") || n.includes("mac & cheese")) return "🍝";
  if (n.includes("noodles")) return "🍜";
  if (n.includes("fries")) return "🍟";
  if (n.includes("wings") || n.includes("nuggets") || n.includes("chicken tikka") || n.includes("tandoori chicken")) return "🍗";
  if (n.includes("grilled chicken") || n.includes("kabab")) return "🍖";
  if (n.includes("roll") || n.includes("shawarma")) return "🌯";
  if (n.includes("dosa") || n.includes("parotta") || n.includes("chapati") || n.includes("poori") || n.includes("paratha")) return "🫓";
  if (n.includes("idli") || n.includes("vada") || n.includes("pongal") || n.includes("upma")) return "🥣";
  if (n.includes("samosa") || n.includes("momos") || n.includes("manchurian") || n.includes("gobi")) return "🥟";
  if (n.includes("fish")) return "🐟";
  if (n.includes("prawn")) return "🍤";
  if (n.includes("crab")) return "🦀";
  if (n.includes("cake") || n.includes("brownie")) return "🍰";
  if (n.includes("ice cream")) return "🍨";
  if (n.includes("shake") || n.includes("drink")) return "🥤";
  if (n.includes("coffee")) return "☕";
  if (n.includes("tea")) return "🍵";
  if (n.includes("juice") || n.includes("mojito")) return "🍹";
  if (n.includes("water")) return "💧";
  if (n.includes("salad")) return "🥗";
  if (n.includes("dal") || n.includes("curry") || n.includes("masala")) return "🍲";
  if (n.includes("rice") || n.includes("pulao")) return "🍚";
  return "🍽️";
}

// Direct Unsplash CDN Image Pool Resolver
function getItemImageUrl(item) {
  const n = item.name.toLowerCase();
  
  // 1. Direct name matches (highest specificity for exact dishes)
  if (n === "chicken biryani") return "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=500&q=80";
  if (n === "mutton biryani") return "https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=500&q=80";
  if (n === "veg biryani") return "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80";
  if (n === "paneer butter masala") return "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=500&q=80";
  if (n === "butter chicken") return "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=500&q=80";
  if (n === "chocolate cake") return "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=500&q=80";
  if (n === "black forest cake") return "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=80";
  if (n === "brownie") return "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80";
  if (n === "ice cream") return "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=500&q=80";
  if (n === "caesar salad") return "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80";
  if (n === "fruit salad") return "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=500&q=80";
  if (n === "french fries") return "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=500&q=80";
  if (n === "peri peri fries") return "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=500&q=80";
  if (n === "chicken wings") return "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=500&q=80";
  if (n === "chicken nuggets") return "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=500&q=80";
  if (n === "pizza margherita") return "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=80";
  if (n === "farmhouse pizza") return "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80";
  if (n === "pepperoni pizza") return "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=500&q=80";
  if (n === "cheese burst pizza") return "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=500&q=80";
  if (n === "veg supreme pizza") return "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=500&q=80";
  if (n === "masala dosa") return "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=500&q=80";
  if (n === "plain dosa") return "https://images.unsplash.com/photo-1589302168068-9a4e6ab1f541?auto=format&fit=crop&w=500&q=80";
  if (n === "onion dosa") return "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=500&q=80";
  if (n === "chicken burger") return "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80";
  if (n === "veg burger") return "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=80";
  if (n === "double cheese burger") return "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=500&q=80";
  if (n === "chicken sandwich") return "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=500&q=80";
  if (n === "veg sandwich") return "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=500&q=80";
  if (n === "club sandwich") return "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=80";

  // 2. Keyword categories with modular variations (for other specific dishes)
  let photoId = "photo-1546069901-ba9599a7e63c"; // General food fallback
  
  if (n.includes("pasta") || n.includes("mac & cheese")) {
    const list = ["photo-1546548970-71785318a17b", "photo-1551183053-bf91a1d81141", "photo-1563379091339-03b21ab4a4f8"];
    photoId = list[item.id % list.length];
  } else if (n.includes("noodles")) {
    const list = ["photo-1585032226651-759b368d7246", "photo-1526318896980-cf78c088247c", "photo-1612966608997-300e801476f5"];
    photoId = list[item.id % list.length];
  } else if (n.includes("momos")) {
    const list = ["photo-1563245372-f21724e3856d", "photo-1544025162-d76694265947"];
    photoId = list[item.id % list.length];
  } else if (n.includes("roll") || n.includes("shawarma")) {
    const list = ["photo-1627308595229-7830a5c91f9f", "photo-1601356616077-695728a17312", "photo-1598103442097-8b74394b98c6"];
    photoId = list[item.id % list.length];
  } else if (n.includes("idli") || n.includes("vada") || n.includes("pongal") || n.includes("upma") || n.includes("poori") || n.includes("parotta") || n.includes("chapati")) {
    const list = ["photo-1589301760014-d929f3979dbc", "photo-1589301890074-59e6237dd7d4", "photo-1601050690597-df056fb4ce78", "photo-1565557623262-b51c2513a641"];
    photoId = list[item.id % list.length];
  } else if (n.includes("juice") || n.includes("mojito")) {
    const list = ["photo-1600271886742-f049cd451bba", "photo-1513558161293-cdaf765ed2fd"];
    photoId = list[item.id % list.length];
  } else if (n.includes("shake")) {
    const list = ["photo-1572490122747-3968b75cc699"];
    photoId = list[item.id % list.length];
  } else if (n.includes("coffee")) {
    const list = ["photo-1541167760496-1628856ab772", "photo-1509042239860-f550ce710b93"];
    photoId = list[item.id % list.length];
  } else if (n.includes("tea")) {
    const list = ["photo-1576092768241-dec231879fc3"];
    photoId = list[item.id % list.length];
  } else if (n.includes("fish") || n.includes("prawn") || n.includes("crab")) {
    const list = ["photo-1519708227418-c8fd9a32b7a2", "photo-1534080564583-6be75777b70a", "photo-1553618551-fba689030290"];
    photoId = list[item.id % list.length];
  } else if (n.includes("curry") || n.includes("dal") || n.includes("masala") || n.includes("tikka") || n.includes("tandoori")) {
    const list = ["photo-1631452180519-c014fe946bc7", "photo-1603894584373-5ac82b2ae398", "photo-1545249390-6bdfa286032f", "photo-1546833999-b9f581a1996d", "photo-1599487488170-d11ec9c172f0", "photo-1626777552726-4a6b54c97e46"];
    photoId = list[item.id % list.length];
  } else if (n.includes("rice") || n.includes("pulao")) {
    const list = ["photo-1596797038530-2c107229654b", "photo-1512058564366-18510be2db19", "photo-1608897013039-887f21d8c804"];
    photoId = list[item.id % list.length];
  } else if (n.includes("samosa") || n.includes("manchurian") || n.includes("gobi") || n.includes("spring rolls") || n.includes("pav bhaji") || n.includes("chole bhature") || n.includes("paratha")) {
    const list = ["photo-1601050690597-df056fb4ce78", "photo-1626132647523-66f5bf380027", "photo-1544025162-d76694265947"];
    photoId = list[item.id % list.length];
  } else if (n.includes("salad")) {
    const list = ["photo-1512621776951-a57141f2eefd", "photo-1540420773420-3366772f4999", "photo-1505576399279-565b52d4ac71"];
    photoId = list[item.id % list.length];
  } else if (n.includes("cake") || n.includes("brownie") || n.includes("ice cream")) {
    const list = ["photo-1578985545062-69928b1d9587", "photo-1606313564200-e75d5e30476c", "photo-1563805042-7684c019e1cb", "photo-1565958011703-44f9829ba187"];
    photoId = list[item.id % list.length];
  } else if (n.includes("drink") || n.includes("water")) {
    const list = ["photo-1572490122747-3968b75cc699", "photo-1548839140-29a749e1cf4d"];
    photoId = list[item.id % list.length];
  }

  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=500&q=80`;
}

// Category mapping helper
function getItemCategory(item) {
  const n = item.name.toLowerCase();
  if (n.includes("biryani") || n.includes("curry") || n.includes("butter masala") || n.includes("butter chicken") || n.includes("dal fry")) {
    return "Biryanis & Mains";
  }
  if (n.includes("rice") || n.includes("noodles") || n.includes("pulao")) {
    return "Rice & Noodles";
  }
  if (n.includes("pizza") || n.includes("pasta") || n.includes("mac & cheese")) {
    return "Pizza & Pasta";
  }
  if (n.includes("burger") || n.includes("sandwich")) {
    return "Burgers & Sandwiches";
  }
  if (n.includes("dosa") || n.includes("idli") || n.includes("vada") || n.includes("poori") || n.includes("pongal") || n.includes("upma") || n.includes("parotta") || n.includes("chapati")) {
    return "South Indian";
  }
  if (n.includes("cake") || n.includes("brownie") || n.includes("ice cream") || n.includes("fruit salad")) {
    return "Desserts";
  }
  if (n.includes("shake") || n.includes("coffee") || n.includes(" tea") || n === "tea" || n.includes("juice") || n.includes("mojito") || n.includes("drink") || n.includes("water")) {
    return "Beverages";
  }
  if (n.includes("salad")) {
    return "Salads & Sides";
  }
  // Fallback covers tandoori, tikka, fries, wings, rolls, momos, manchurian
  return "Snacks & Starters";
}

// Veg vs Non-Veg mapping helper
function getItemDietType(item) {
  const n = item.name.toLowerCase();
  const nonVegKeywords = ["chicken", "mutton", "prawn", "fish", "crab", "egg", "pepperoni", "wings", "nuggets"];
  const isNonVeg = nonVegKeywords.some(keyword => n.includes(keyword));
  // Override: Veg Kothu Parotta, Veg Fried Rice, Veg Noodles, Veg Momos are explicitly Veg
  if (n.includes("veg") && !n.includes("non-veg")) return "veg";
  return isNonVeg ? "nonveg" : "veg";
}

// 2. Initialize Application
function initApp() {
  // Load Theme
  const savedTheme = localStorage.getItem("bitecraft-theme") || "dark";
  setTheme(savedTheme);

  // Enrich original dataset with category and diet parameters
  enrichedFoodItems = foodItems.map(item => {
    return {
      ...item,
      category: getItemCategory(item),
      diet: getItemDietType(item),
      emoji: getItemEmoji(item.name),
      imageUrl: getItemImageUrl(item)
    };
  });

  // Dynamic layout setup
  renderCategoryChips();
  renderMenuGrid();
  setupEventListeners();
  populateTableCategoryFilter();
  renderDataTable();
}

// Toggle Theme Handler
function setTheme(theme) {
  activeTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("bitecraft-theme", theme);
  
  // Re-render charts to adjust text colors for current theme
  if (document.getElementById("analytics-view").classList.contains("hidden") === false) {
    renderAnalyticsDashboard();
  }
}

// 3. Render Categorization Chips
function renderCategoryChips() {
  const container = document.getElementById("category-chips-list");
  
  // Count items in each category
  const counts = { all: enrichedFoodItems.length };
  enrichedFoodItems.forEach(item => {
    counts[item.category] = (counts[item.category] || 0) + 1;
  });

  const categories = ["all", ...new Set(enrichedFoodItems.map(item => item.category))];
  
  container.innerHTML = categories.map(cat => {
    const displayName = cat === "all" ? "All Items" : cat;
    const isActive = cat === currentCategoryFilter ? "active" : "";
    return `
      <button class="category-chip ${isActive}" data-category="${cat}">
        ${displayName} (${counts[cat]})
      </button>
    `;
  }).join("");
}

// Populate table category dropdown
function populateTableCategoryFilter() {
  const select = document.getElementById("table-cat-select");
  const categories = [...new Set(enrichedFoodItems.map(item => item.category))];
  
  select.innerHTML = '<option value="all">All Categories</option>' + 
    categories.map(cat => `<option value="${cat}">${cat}</option>`).join("");
}

// 4. Render Menu Cards Grid
function renderMenuGrid() {
  const grid = document.getElementById("food-items-grid");
  const activeSummary = document.getElementById("active-filters-summary");
  const summaryText = document.getElementById("filters-summary-text");
  
  // Filtering Logic
  let filtered = enrichedFoodItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(currentSearchQuery.toLowerCase()) || 
                          item.category.toLowerCase().includes(currentSearchQuery.toLowerCase());
    const matchesCategory = currentCategoryFilter === "all" || item.category === currentCategoryFilter;
    const matchesDiet = currentDietFilter === "all" || item.diet === currentDietFilter;
    return matchesSearch && matchesCategory && matchesDiet;
  });

  // Sorting Logic
  if (currentSortOption === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (currentSortOption === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (currentSortOption === "name-asc") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else {
    // Default ID sorting
    filtered.sort((a, b) => a.id - b.id);
  }

  // Update Summary bar text
  const isFilteredActive = currentCategoryFilter !== "all" || currentDietFilter !== "all" || currentSearchQuery !== "";
  if (isFilteredActive) {
    activeSummary.classList.remove("hidden");
    summaryText.innerText = `Found ${filtered.length} culinary matches based on filters.`;
  } else {
    activeSummary.classList.add("hidden");
  }

  // Grid output
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-results-state">
        <i class="fa-solid fa-cookie-bite"></i>
        <h3>No Culinary Delights Found</h3>
        <p>Try widening your filters or clearing your search queries.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(item => {
    const cartItem = cart.find(ci => ci.item.id === item.id);
    const hasCartQty = cartItem ? cartItem.quantity : 0;
    
    // Grid Item Action Builder
    let actionBlock = "";
    if (hasCartQty > 0) {
      actionBlock = `
        <div class="qty-controller">
          <button class="qty-btn" onclick="modifyCartQty(${item.id}, -1)" aria-label="Decrease quantity"><i class="fa-solid fa-minus"></i></button>
          <span class="qty-val">${hasCartQty}</span>
          <button class="qty-btn" onclick="modifyCartQty(${item.id}, 1)" aria-label="Increase quantity"><i class="fa-solid fa-plus"></i></button>
        </div>
      `;
    } else {
      actionBlock = `
        <button class="add-btn" onclick="addToCart(${item.id})">
          <i class="fa-solid fa-plus"></i> Add to Cart
        </button>
      `;
    }

    const themeClass = item.diet === "veg" ? "veg-theme" : "nonveg-theme";
    const dietLabel = item.diet === "veg" ? "Veg" : "Non-Veg";

    return `
      <article class="food-card ${themeClass}" id="card-item-${item.id}">
        <div class="card-media">
          <img src="${item.imageUrl}" alt="${item.name}" loading="lazy" onerror="this.style.opacity='0';">
          <div class="media-grid-overlay"></div>
          <span class="card-emoji-visual" style="position: absolute; z-index: 0;">${item.emoji}</span>
          <span class="diet-badge ${item.diet}">${dietLabel}</span>
          <span class="price-badge">₹${item.price}</span>
        </div>
        <div class="card-details">
          <span class="card-category">${item.category}</span>
          <h3 class="card-title">${item.name}</h3>
          <div class="card-spacer"></div>
          <div class="card-actions">
            <div class="card-price-display">
              <span class="price-label">Cost</span>
              <span class="price-amount">₹${item.price}</span>
            </div>
            ${actionBlock}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// 5. Cart Operations
window.addToCart = function(itemId) {
  const item = enrichedFoodItems.find(i => i.id === itemId);
  if (!item) return;

  const existing = cart.find(ci => ci.item.id === itemId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ item, quantity: 1 });
  }

  // Animate floating badge
  const badge = document.getElementById("cart-count");
  badge.classList.remove("cart-badge-bounce");
  void badge.offsetWidth; // Trigger reflow
  badge.classList.add("cart-badge-bounce");

  updateCartUI();
  renderMenuGrid();
};

window.modifyCartQty = function(itemId, change) {
  const index = cart.findIndex(ci => ci.item.id === itemId);
  if (index === -1) return;

  cart[index].quantity += change;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  
  updateCartUI();
  renderMenuGrid();
};

window.removeFromCart = function(itemId) {
  cart = cart.filter(ci => ci.item.id !== itemId);
  updateCartUI();
  renderMenuGrid();
};

function updateCartUI() {
  const cartList = document.getElementById("cart-items-list");
  const cartCount = document.getElementById("cart-count");
  const cartSummaryBlock = document.getElementById("cart-summary-block");
  
  // Total Items Count
  const totalCount = cart.reduce((acc, ci) => acc + ci.quantity, 0);
  cartCount.innerText = totalCount;

  if (cart.length === 0) {
    cartList.innerHTML = `
      <div class="empty-cart-state">
        <i class="fa-solid fa-face-meh"></i>
        <p>Your cart is empty!</p>
        <span>Explore our menu and add something delicious to get started.</span>
      </div>
    `;
    cartSummaryBlock.classList.add("hidden");
    return;
  }

  cartSummaryBlock.classList.remove("hidden");
  
  // Populate cart items
  cartList.innerHTML = cart.map(ci => {
    const typeClass = ci.item.diet === "veg" ? "veg" : "nonveg";
    return `
      <div class="cart-item">
        <div class="cart-item-visual">
          ${ci.item.emoji}
        </div>
        <div class="cart-item-details">
          <h4 class="cart-item-name">${ci.item.name}</h4>
          <span class="cart-item-price">₹${ci.item.price} &times; ${ci.quantity}</span>
        </div>
        <div class="qty-controller" style="margin-right: 0.5rem;">
          <button class="qty-btn" style="width:26px; height:26px;" onclick="modifyCartQty(${ci.item.id}, -1)"><i class="fa-solid fa-minus" style="font-size:0.7rem;"></i></button>
          <span class="qty-val" style="font-size:0.75rem; width:16px;">${ci.quantity}</span>
          <button class="qty-btn" style="width:26px; height:26px;" onclick="modifyCartQty(${ci.item.id}, 1)"><i class="fa-solid fa-plus" style="font-size:0.7rem;"></i></button>
        </div>
        <button class="cart-item-remove-btn" onclick="removeFromCart(${ci.item.id})" aria-label="Remove item">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    `;
  }).join("");

  calculateCartTotals();
}

// Calculate taxes, promo codes and subtotals
function calculateCartTotals() {
  const subtotal = cart.reduce((acc, ci) => acc + (ci.item.price * ci.quantity), 0);
  let discount = 0;
  let deliveryFee = subtotal > 500 ? 0 : 40; // Free delivery threshold

  // Apply Coupon
  if (appliedPromoCode === "WELCOME50") {
    discount = subtotal * 0.10; // 10% discount
  } else if (appliedPromoCode === "BITEFREE") {
    deliveryFee = 0; // Free delivery
  }

  const tax = (subtotal - discount) * 0.05; // 5% GST
  const grandTotal = subtotal - discount + tax + deliveryFee;

  // DOM update
  document.getElementById("cart-subtotal").innerText = `₹${subtotal.toFixed(2)}`;
  
  const discountRow = document.getElementById("promo-discount-row");
  if (discount > 0) {
    discountRow.classList.remove("hidden");
    document.getElementById("cart-discount").innerText = `-₹${discount.toFixed(2)}`;
  } else {
    discountRow.classList.add("hidden");
  }

  document.getElementById("cart-tax").innerText = `₹${tax.toFixed(2)}`;
  document.getElementById("cart-delivery").innerText = deliveryFee === 0 ? "FREE" : `₹${deliveryFee.toFixed(2)}`;
  document.getElementById("cart-grand-total").innerText = `₹${grandTotal.toFixed(2)}`;

  // Save totals in cart object variables for simulated invoicing
  cart.totals = { subtotal, discount, tax, deliveryFee, grandTotal };
}

// Promo Code Handler
function handlePromoCode() {
  const input = document.getElementById("promo-code-input");
  const msg = document.getElementById("promo-msg");
  const code = input.value.trim().toUpperCase();

  if (code === "") {
    msg.className = "promo-status-msg error";
    msg.innerText = "Please enter a valid code.";
    return;
  }

  if (code === "WELCOME50") {
    appliedPromoCode = "WELCOME50";
    msg.className = "promo-status-msg success";
    msg.innerText = "Coupon WELCOME50 applied! 10% off subtotal.";
  } else if (code === "BITEFREE") {
    appliedPromoCode = "BITEFREE";
    msg.className = "promo-status-msg success";
    msg.innerText = "Coupon BITEFREE applied! Free delivery.";
  } else {
    appliedPromoCode = "";
    msg.className = "promo-status-msg error";
    msg.innerText = "Invalid promo code code. Try WELCOME50 or BITEFREE.";
  }

  calculateCartTotals();
}

// 6. Checkout Receipt Invoice Generator
function simulateCheckout() {
  if (cart.length === 0) return;

  // Contact Details Validation
  const nameInput = document.getElementById("checkout-name");
  const phoneInput = document.getElementById("checkout-phone");
  const addressInput = document.getElementById("checkout-address");
  const errorMsg = document.getElementById("checkout-validation-error");

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const address = addressInput.value.trim();

  if (!name || !phone || !address) {
    errorMsg.innerText = "Please fill in contact name, phone, and address.";
    errorMsg.classList.remove("hidden");
    return;
  }

  if (phone.length < 8) {
    errorMsg.innerText = "Please enter a valid phone number.";
    errorMsg.classList.remove("hidden");
    return;
  }

  errorMsg.classList.add("hidden");

  // Bind values to receipt details
  document.getElementById("receipt-cust-name").innerText = name;
  document.getElementById("receipt-cust-phone").innerText = phone;
  document.getElementById("receipt-cust-address").innerText = address;

  const modal = document.getElementById("checkout-modal-backdrop");
  const receiptItemsList = document.getElementById("receipt-items-container");
  
  // Date formatting
  const receiptDateStr = document.getElementById("receipt-date-str");
  const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
  receiptDateStr.innerText = new Date().toLocaleDateString('en-US', options);

  // Map receipt row items
  receiptItemsList.innerHTML = cart.map(ci => `
    <div class="receipt-item-line">
      <span>${ci.item.name} &times; ${ci.quantity}</span>
      <span>₹${(ci.item.price * ci.quantity).toFixed(2)}</span>
    </div>
  `).join("");

  // Map calculation totals
  const totals = cart.totals;
  document.getElementById("receipt-subtotal").innerText = `₹${totals.subtotal.toFixed(2)}`;
  
  const discountRow = document.getElementById("receipt-discount-row");
  if (totals.discount > 0) {
    discountRow.classList.remove("hidden");
    document.getElementById("receipt-discount").innerText = `-₹${totals.discount.toFixed(2)}`;
  } else {
    discountRow.classList.add("hidden");
  }

  document.getElementById("receipt-tax").innerText = `₹${totals.tax.toFixed(2)}`;
  document.getElementById("receipt-delivery").innerText = totals.deliveryFee === 0 ? "FREE" : `₹${totals.deliveryFee.toFixed(2)}`;
  document.getElementById("receipt-grand-total").innerText = `₹${totals.grandTotal.toFixed(2)}`;

  // Open modal receipt
  modal.style.display = "flex";
  
  // Clear shopping cart state after successful checkout simulation
  cart = [];
  appliedPromoCode = "";
  document.getElementById("promo-code-input").value = "";
  document.getElementById("promo-msg").innerText = "";
  
  // Reset contact form
  nameInput.value = "";
  phoneInput.value = "";
  addressInput.value = "";
  
  updateCartUI();
  renderMenuGrid();
}

// 7. Menu Analytics Dashboard Panel
function renderAnalyticsDashboard() {
  // Metric Calculators
  const totalItems = enrichedFoodItems.length;
  const avgPrice = enrichedFoodItems.reduce((acc, item) => acc + item.price, 0) / totalItems;
  
  const vegCount = enrichedFoodItems.filter(i => i.diet === "veg").length;
  const nonVegCount = totalItems - vegCount;
  const vegPct = ((vegCount / totalItems) * 100).toFixed(0);
  const nonVegPct = (100 - vegPct).toFixed(0);

  // Group average prices per category
  const categories = [...new Set(enrichedFoodItems.map(item => item.category))];
  const catStats = categories.map(cat => {
    const items = enrichedFoodItems.filter(i => i.category === cat);
    const avg = items.reduce((acc, i) => acc + i.price, 0) / items.length;
    return { name: cat, avg: avg, count: items.length };
  });

  // Find Premium Category (highest average price)
  catStats.sort((a, b) => b.avg - a.avg);
  const premiumCat = catStats[0];

  // Update Scorecards
  document.getElementById("stat-total-items").innerText = totalItems;
  document.getElementById("stat-avg-price").innerText = `₹${avgPrice.toFixed(2)}`;
  document.getElementById("stat-veg-split").innerText = `${vegPct}% / ${nonVegPct}%`;
  document.getElementById("stat-premium-cat").innerText = `${premiumCat.name} (Avg: ₹${premiumCat.avg.toFixed(0)})`;

  // Draw Charts
  renderCharts(categories, catStats, vegCount, nonVegCount);
  
  // Dynamic Text Insights Generator
  renderInsightsPanel(catStats, vegCount, totalItems, premiumCat);
}

// Render Charts via CDN Chart.js
function renderCharts(categories, catStats, vegCount, nonVegCount) {
  // Theme check for grid/text styling configuration
  const textColor = activeTheme === "dark" ? "#e2e8f0" : "#0f172a";
  const gridColor = activeTheme === "dark" ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.06)";

  // A. Category Price Bar Chart
  const ctxCat = document.getElementById("categoryPriceChart").getContext("2d");
  if (catPriceChartInstance) catPriceChartInstance.destroy();
  
  catStats.sort((a, b) => b.avg - a.avg); // Sort highest price first
  catPriceChartInstance = new Chart(ctxCat, {
    type: 'bar',
    data: {
      labels: catStats.map(s => s.name),
      datasets: [{
        label: 'Average Price (₹)',
        data: catStats.map(s => s.avg),
        backgroundColor: 'rgba(255, 125, 59, 0.75)',
        borderColor: 'hsl(20, 100%, 61%)',
        borderWidth: 1.5,
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: { label: (context) => `Avg: ₹${context.raw.toFixed(1)}` }
        }
      },
      scales: {
        x: { ticks: { color: textColor }, grid: { display: false } },
        y: { ticks: { color: textColor }, grid: { color: gridColor } }
      }
    }
  });

  // B. Dietary Split Doughnut Chart
  const ctxDiet = document.getElementById("dietarySplitChart").getContext("2d");
  if (dietSplitChartInstance) dietSplitChartInstance.destroy();
  
  dietSplitChartInstance = new Chart(ctxDiet, {
    type: 'doughnut',
    data: {
      labels: ['Vegetarian', 'Non-Vegetarian'],
      datasets: [{
        data: [vegCount, nonVegCount],
        backgroundColor: [
          'rgba(16, 185, 129, 0.85)', // Veg color
          'rgba(239, 68, 68, 0.85)'   // Non-veg color
        ],
        borderWidth: activeTheme === "dark" ? 2 : 1,
        borderColor: activeTheme === "dark" ? '#1e293b' : '#ffffff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: textColor, font: { family: 'Inter', size: 11 } }
        }
      },
      cutout: '65%'
    }
  });

  // C. Price Range brackets distributions
  const brackets = {
    budget: enrichedFoodItems.filter(i => i.price < 100).length,
    economy: enrichedFoodItems.filter(i => i.price >= 100 && i.price < 200).length,
    mid: enrichedFoodItems.filter(i => i.price >= 200 && i.price < 300).length,
    premium: enrichedFoodItems.filter(i => i.price >= 300).length
  };

  const ctxBrac = document.getElementById("priceBracketChart").getContext("2d");
  if (priceBracketChartInstance) priceBracketChartInstance.destroy();

  priceBracketChartInstance = new Chart(ctxBrac, {
    type: 'polarArea',
    data: {
      labels: ['Budget (<₹100)', 'Economy (₹100-200)', 'Mid-tier (₹200-300)', 'Premium (₹300+)'],
      datasets: [{
        data: [brackets.budget, brackets.economy, brackets.mid, brackets.premium],
        backgroundColor: [
          'rgba(59, 130, 246, 0.7)',
          'rgba(16, 185, 129, 0.7)',
          'rgba(245, 158, 11, 0.7)',
          'rgba(139, 92, 246, 0.7)'
        ],
        borderColor: activeTheme === "dark" ? '#1e293b' : '#ffffff',
        borderWidth: 1.5
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          grid: { color: gridColor },
          angleLines: { color: gridColor },
          ticks: { display: false }
        }
      },
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: textColor, font: { family: 'Inter', size: 10 } }
        }
      }
    }
  });
}

// Generate dynamic text insights in insights panel
function renderInsightsPanel(catStats, vegCount, totalItems, premiumCat) {
  const container = document.getElementById("analytics-insights-container");
  
  // Sort items to get highest and lowest price
  const sortedByPrice = [...enrichedFoodItems].sort((a,b) => b.price - a.price);
  const maxPriceItem = sortedByPrice[0];
  const minPriceItem = sortedByPrice[sortedByPrice.length - 1];

  // Most affordable category
  const affordableCat = catStats[catStats.length - 1];

  container.innerHTML = `
    <div class="insight-item premium-insight">
      <i class="fa-solid fa-crown insight-item-icon"></i>
      <div class="insight-text-block">
        <h4>Premium Category Peak</h4>
        <p>The <strong>${premiumCat.name}</strong> category demands the highest average pricing at <strong>₹${premiumCat.avg.toFixed(0)}</strong> per item. It represents the flagship premium offering on the menu.</p>
      </div>
    </div>

    <div class="insight-item positive-insight">
      <i class="fa-solid fa-leaf insight-item-icon"></i>
      <div class="insight-text-block">
        <h4>Green Menu Strength</h4>
        <p>Vegetarian options make up <strong>${((vegCount / totalItems)*100).toFixed(0)}%</strong> of the menu (<strong>${vegCount}</strong> total items). This indicates strong alignment with vegetarian audiences.</p>
      </div>
    </div>

    <div class="insight-item">
      <i class="fa-solid fa-wallet insight-item-icon"></i>
      <div class="insight-text-block">
        <h4>Affordability Spectrum</h4>
        <p>The cheapest option is the <strong>${minPriceItem.name}</strong> at <strong>₹${minPriceItem.price}</strong>, while the flagship premium offering is the <strong>${maxPriceItem.name}</strong> at <strong>₹${maxPriceItem.price}</strong>.</p>
      </div>
    </div>

    <div class="insight-item positive-insight">
      <i class="fa-solid fa-tags insight-item-icon"></i>
      <div class="insight-text-block">
        <h4>Budget Friendly Cuisines</h4>
        <p>The most budget-friendly cuisine sector is <strong>${affordableCat.name}</strong>, with an average price tag of just <strong>₹${affordableCat.avg.toFixed(0)}</strong> per menu item.</p>
      </div>
    </div>
  `;
}

// 8. Raw Menu Data Inspector (Table Engine)
function renderDataTable() {
  const tbody = document.getElementById("table-body");
  
  // Filter
  let filtered = enrichedFoodItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(tableSearchQuery.toLowerCase()) || 
                          item.category.toLowerCase().includes(tableSearchQuery.toLowerCase());
    const matchesCategory = tableCategoryFilter === "all" || item.category === tableCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Sort table based on header click states
  filtered.sort((a, b) => {
    let valA = a[tableSortKey];
    let valB = b[tableSortKey];
    
    // Sort strings case insensitively
    if (typeof valA === "string") valA = valA.toLowerCase();
    if (typeof valB === "string") valB = valB.toLowerCase();
    
    if (valA < valB) return tableSortAscending ? -1 : 1;
    if (valA > valB) return tableSortAscending ? 1 : -1;
    return 0;
  });

  tbody.innerHTML = filtered.map(item => {
    const typeLabel = item.diet === "veg" ? "VEG" : "NON-VEG";
    const typeClass = item.diet === "veg" ? "veg" : "nonveg";
    return `
      <tr>
        <td>#${item.id}</td>
        <td style="font-weight:600;">${item.name}</td>
        <td>${item.category}</td>
        <td><span class="type-pill ${typeClass}">${typeLabel}</span></td>
        <td style="font-family:var(--font-heading); font-weight:700;">₹${item.price}</td>
      </tr>
    `;
  }).join("");
}

// Set up UI Event listeners
function setupEventListeners() {
  // Tab Switchers
  const tabMenuBtn = document.getElementById("tab-menu");
  const tabAnalyticsBtn = document.getElementById("tab-analytics");
  const tabSupportBtn = document.getElementById("tab-support");
  const menuView = document.getElementById("menu-view");
  const analyticsView = document.getElementById("analytics-view");
  const supportView = document.getElementById("support-view");
  const heroSec = document.getElementById("hero-sec");

  tabMenuBtn.addEventListener("click", () => {
    tabMenuBtn.classList.add("active");
    tabAnalyticsBtn.classList.remove("active");
    tabSupportBtn.classList.remove("active");
    menuView.classList.remove("hidden");
    analyticsView.classList.add("hidden");
    supportView.classList.add("hidden");
    heroSec.classList.remove("hidden");
  });

  tabAnalyticsBtn.addEventListener("click", () => {
    tabAnalyticsBtn.classList.add("active");
    tabMenuBtn.classList.remove("active");
    tabSupportBtn.classList.remove("active");
    menuView.classList.add("hidden");
    analyticsView.classList.remove("hidden");
    supportView.classList.add("hidden");
    heroSec.classList.add("hidden");
    renderAnalyticsDashboard(); // Render charts on load
  });

  tabSupportBtn.addEventListener("click", () => {
    tabSupportBtn.classList.add("active");
    tabMenuBtn.classList.remove("active");
    tabAnalyticsBtn.classList.remove("active");
    menuView.classList.add("hidden");
    analyticsView.classList.add("hidden");
    supportView.classList.remove("hidden");
    heroSec.classList.add("hidden");
  });

  // Theme Toggler
  document.getElementById("theme-toggle-btn").addEventListener("click", () => {
    const nextTheme = activeTheme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  });

  // Cart Drawer open/close triggers
  const cartBackdrop = document.getElementById("cart-backdrop-overlay");
  const cartDrawer = document.getElementById("cart-drawer-panel");
  const cartTrigger = document.getElementById("cart-trigger-btn");
  const cartClose = document.getElementById("cart-close-btn");

  const openDrawer = () => {
    cartBackdrop.style.display = "block";
    // Trigger paint before class addition for transition effect
    void cartDrawer.offsetWidth;
    cartDrawer.classList.add("open");
  };

  const closeDrawer = () => {
    cartDrawer.classList.remove("open");
    setTimeout(() => {
      cartBackdrop.style.display = "none";
    }, 350); // Timeout matches transition speed
  };

  cartTrigger.addEventListener("click", openDrawer);
  cartClose.addEventListener("click", closeDrawer);
  cartBackdrop.addEventListener("click", closeDrawer);

  // Search input events with debouncing or direct input
  const searchInput = document.getElementById("search-input");
  const searchClear = document.getElementById("search-clear-btn");

  searchInput.addEventListener("input", (e) => {
    currentSearchQuery = e.target.value;
    if (currentSearchQuery !== "") {
      searchClear.classList.remove("hidden");
    } else {
      searchClear.classList.add("hidden");
    }
    renderMenuGrid();
  });

  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    currentSearchQuery = "";
    searchClear.classList.add("hidden");
    renderMenuGrid();
  });

  // Reset filter link button
  document.getElementById("reset-filters-btn").addEventListener("click", () => {
    searchInput.value = "";
    currentSearchQuery = "";
    searchClear.classList.add("hidden");
    
    currentCategoryFilter = "all";
    const chips = document.querySelectorAll(".category-chip");
    chips.forEach(c => c.classList.remove("active"));
    const allChip = Array.from(chips).find(c => c.getAttribute("data-category") === "all");
    if (allChip) allChip.classList.add("active");

    currentDietFilter = "all";
    document.querySelectorAll(".diet-btn").forEach(b => b.classList.remove("active"));
    document.getElementById("diet-all").classList.add("active");

    renderMenuGrid();
  });

  // Category chip item selection click trigger delegate
  document.getElementById("category-chips-list").addEventListener("click", (e) => {
    const chip = e.target.closest(".category-chip");
    if (!chip) return;

    document.querySelectorAll(".category-chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");

    currentCategoryFilter = chip.getAttribute("data-category");
    renderMenuGrid();
  });

  // Diet filter btn click handlers
  document.querySelectorAll(".diet-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      document.querySelectorAll(".diet-btn").forEach(b => b.classList.remove("active"));
      const targetBtn = e.target.closest(".diet-btn");
      targetBtn.classList.add("active");
      currentDietFilter = targetBtn.getAttribute("data-diet");
      renderMenuGrid();
    });
  });

  // Sort options change triggers
  document.getElementById("sort-select").addEventListener("change", (e) => {
    currentSortOption = e.target.value;
    renderMenuGrid();
  });

  // Cart summary footer action triggers
  document.getElementById("promo-apply-btn").addEventListener("click", handlePromoCode);
  document.getElementById("checkout-action-btn").addEventListener("click", () => {
    closeDrawer();
    simulateCheckout();
  });

  // Receipt Close handler modal done button
  document.getElementById("close-modal-btn").addEventListener("click", () => {
    document.getElementById("checkout-modal-backdrop").style.display = "none";
  });

  // Data Table Search & Category Filter Actions
  document.getElementById("table-search-input").addEventListener("input", (e) => {
    tableSearchQuery = e.target.value;
    renderDataTable();
  });

  document.getElementById("table-cat-select").addEventListener("change", (e) => {
    tableCategoryFilter = e.target.value;
    renderDataTable();
  });

  // Sorting Header click delegates
  document.querySelectorAll("#menu-data-table th").forEach(th => {
    th.addEventListener("click", () => {
      const sortKey = th.getAttribute("data-sort");
      if (tableSortKey === sortKey) {
        // Toggle direction
        tableSortAscending = !tableSortAscending;
      } else {
        tableSortKey = sortKey;
        tableSortAscending = true;
      }

      // Refresh headers arrow styling
      document.querySelectorAll("#menu-data-table th i").forEach(icon => {
        icon.className = "fa-solid fa-sort";
      });
      const icon = th.querySelector("i");
      icon.className = tableSortAscending ? "fa-solid fa-sort-up" : "fa-solid fa-sort-down";

      renderDataTable();
    });
  });

  // Accordion Toggle Logic
  document.querySelectorAll(".accordion-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const parent = btn.parentElement;
      const content = parent.querySelector(".accordion-content");
      
      // Close other accordions
      document.querySelectorAll(".accordion-item").forEach(item => {
        if (item !== parent) {
          item.querySelector(".accordion-btn").classList.remove("active");
          item.querySelector(".accordion-content").style.maxHeight = null;
        }
      });

      btn.classList.toggle("active");
      if (btn.classList.contains("active")) {
        content.style.maxHeight = content.scrollHeight + "px";
      } else {
        content.style.maxHeight = null;
      }
    });
  });

  // Support Ticket Submit Logic
  const ticketForm = document.getElementById("support-ticket-form");
  const ticketStatus = document.getElementById("ticket-status");

  ticketForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // Simulate loading
    const submitBtn = ticketForm.querySelector(".submit-ticket-btn");
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting...';
    
    setTimeout(() => {
      const ticketRef = "BC-TK-" + Math.floor(10000 + Math.random() * 90000);
      ticketStatus.className = "ticket-status-msg success";
      ticketStatus.innerText = `Ticket submitted successfully! Reference #${ticketRef}. We will email you back within 15 minutes.`;
      ticketStatus.classList.remove("hidden");
      
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      
      // Clear form
      ticketForm.reset();
      
      // Auto hide msg after 6 seconds
      setTimeout(() => {
        ticketStatus.classList.add("hidden");
      }, 6000);
    }, 1200);
  });
}

// Window load init app trigger
window.addEventListener("DOMContentLoaded", initApp);
