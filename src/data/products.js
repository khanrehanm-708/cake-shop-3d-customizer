export const products = [
  {
    id: 1,
    name: "Classic Vanilla Cake",
    category: "Cakes",
    description: "Rich vanilla sponge cake with buttercream frosting",
    price: 1200,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80",
    rating: 4.9,
    reviews: 128,
    tags: ["Classic", "Vanilla"],
  },
  {
    id: 2,
    name: "Chocolate Fudge Cake",
    category: "Chocolate",
    description: "Decadent chocolate sponge with rich fudge filling",
    price: 1500,
    image: "https://images.unsplash.com/photo-1617829204465-4549a7ff9088?w=800&q=80",
    rating: 4.8,
    reviews: 96,
    tags: ["Chocolate", "Premium"],
  },
  {
    id: 3,
    name: "Red Velvet Cake",
    category: "Cakes",
    description: "Velvety red velvet sponge with cream cheese frosting",
    price: 1400,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80",
    rating: 4.9,
    reviews: 156,
    tags: ["Red Velvet", "Classic"],
  },
  {
    id: 4,
    name: "Strawberry Cupcake",
    category: "Cupcakes",
    description: "Fluffy vanilla cupcake with strawberry frosting",
    price: 150,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80",
    rating: 4.7,
    reviews: 89,
    tags: ["Strawberry", "Mini"],
  },
  {
    id: 5,
    name: "Chocolate Chip Cookies",
    category: "Cookies",
    description: "Soft baked cookies with chocolate chips",
    price: 100,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=80",
    rating: 4.8,
    reviews: 245,
    tags: ["Cookies", "Chocolate"],
  },
  {
    id: 6,
    name: "Cheesecake Slice",
    category: "Cheesecakes",
    description: "Creamy baked cheesecake with berry topping",
    price: 350,
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800&q=80",
    rating: 4.9,
    reviews: 178,
    tags: ["Cheesecake", "Berry"],
  },
  {
    id: 7,
    name: "Brownie Fudge",
    category: "Brownies",
    description: "Rich dark chocolate brownie with fudge center",
    price: 200,
    image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=800&q=80",
    rating: 4.8,
    reviews: 112,
    tags: ["Brownie", "Chocolate"],
  },
  {
    id: 8,
    name: "Belgian Chocolate Truffles",
    category: "Chocolates",
    description: "Premium Belgian chocolate truffles",
    price: 300,
    image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=800&q=80",
    rating: 5.0,
    reviews: 67,
    tags: ["Chocolate", "Premium"],
  },
];

// Default customization options - can be overridden by admin panel via localStorage
export const defaultCustomizationOptions = {
  shapes: [
    { id: "round", name: "Round", price: 0, description: "Classic circular cake" },
    { id: "square", name: "Square", price: 100, description: "Modern squared cake" },
    { id: "rectangle", name: "Rectangle", price: 200, description: "Sheet cake for large parties" },
    { id: "heart", name: "Heart-Shaped", price: 150, description: "Romantic heart cake" },
  ],
  sizes: [
    { id: "small", name: "Small (6 inches)", price: 800, description: "Serves 4-6" },
    { id: "medium", name: "Medium (8 inches)", price: 1000, description: "Serves 8-10" },
    { id: "large", name: "Large (10 inches)", price: 1200, description: "Serves 12-15" },
  ],
  tiers: [
    { id: "1", name: "Single Tier", price: 0 },
    { id: "2", name: "Double Tier", price: 400 },
    { id: "3", name: "Triple Tier", price: 800 },
  ],
  flavors: [
    { id: "vanilla", name: "Vanilla Bean", price: 0 },
    { id: "chocolate", name: "Chocolate", price: 0 },
    { id: "strawberry", name: "Strawberry", price: 0 },
    { id: "redvelvet", name: "Red Velvet", price: 100 },
    { id: "butterscotch", name: "Butterscotch", price: 50 },
    { id: "blackforest", name: "Black Forest", price: 120 },
  ],
  frostings: [
    { id: "buttercream", name: "Buttercream", price: 0 },
    { id: "chocolateganache", name: "Chocolate Ganache", price: 150 },
    { id: "creamcheese", name: "Cream Cheese", price: 100 },
    { id: "whippedcream", name: "Whipped Cream", price: 0 },
  ],
  frostingColors: [
    { id: "pink", name: "Blush Pink", price: 0, color: "#f8d0d8" },
    { id: "lavender", name: "Lavender", price: 0, color: "#e8e0f0" },
    { id: "white", name: "Classic White", price: 0, color: "#ffffff" },
    { id: "gold", name: "Gold", price: 100, color: "#f0d080" },
    { id: "peach", name: "Soft Peach", price: 0, color: "#fcd3c1" },
    { id: "mint", name: "Mint Green", price: 50, color: "#c1f0d0" },
  ],
  decorations: [
    { id: "chocolate", name: "Chocolate Drizzle", price: 120 },
    { id: "strawberry", name: "Fresh Strawberries", price: 100 },
    { id: "blueberry", name: "Blueberries", price: 80 },
    { id: "cherry", name: "Cherries", price: 60 },
    { id: "goldleaf", name: "Gold Leaf", price: 200 },
    { id: "sprinkles", name: "Rainbow Sprinkles", price: 50 },
    { id: "flowers", name: "Edible Flowers", price: 150 },
    { id: "macarons", name: "French Macarons", price: 180 },
  ],
};

// Export merged options (localStorage overrides defaults)
export const getCustomizationOptions = () => {
  if (typeof window === 'undefined') return defaultCustomizationOptions;
  try {
    const saved = localStorage.getItem('alisha_cake_options');
    if (saved) {
      const parsed = JSON.parse(saved);
      return { ...defaultCustomizationOptions, ...parsed };
    }
  } catch (e) {}
  return defaultCustomizationOptions;
};

// For backward compatibility with existing imports
export const customizationOptions = defaultCustomizationOptions;

export const categories = [
  { id: "birthday", name: "Birthday Cakes", description: "Celebrate special moments with themed cakes", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80" },
  { id: "custom", name: "Custom Cakes", description: "Made to order with your personal design", image: "https://images.unsplash.com/photo-1617829204465-4549a7ff9088?w=800&q=80" },
  { id: "chocolate", name: "Chocolate Cakes", description: "Rich, indulgent chocolate creations", image: "https://images.unsplash.com/photo-1617829204465-4549a7ff9088?w=800&q=80" },
  { id: "photo", name: "Photo Cakes", description: "Personalized cakes with printed images", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80" },
  { id: "cupcakes", name: "Cupcakes", description: "Bite-sized treats for every occasion", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80" },
  { id: "brownies", name: "Brownies", description: "Fudgy, rich chocolate brownies", image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=800&q=80" },
  { id: "pastries", name: "Pastries", description: "Delicious baked pastries and croissants", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=80" },
  { id: "cheesecakes", name: "Cheesecakes", description: "Creamy, smooth cheesecakes", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800&q=80" },
  { id: "jars", name: "Dessert Jars", description: "Layered desserts in beautiful jars", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80" },
  { id: "cookies", name: "Cookies & More", description: "Freshly baked cookies and treats", image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=80" },
];

export const testimonials = [
  { id: 1, name: "Sarah Johnson", text: "The best cakes I've ever had! Beautiful presentation and incredibly delicious.", rating: 5, product: "Chocolate Fudge Cake" },
  { id: 2, name: "Michael Chen", text: "Made a custom cake for my daughter's birthday. She was absolutely thrilled!", rating: 5, product: "Custom Cake" },
  { id: 3, name: "Emily Watson", text: "Fresh, beautiful, and full of flavor. The cheesecake is amazing!", rating: 5, product: "Cheesecake Slice" },
  { id: 4, name: "David Patel", text: "Excellent quality and great customer service. Highly recommended!", rating: 5, product: "Vanilla Cake" },
];