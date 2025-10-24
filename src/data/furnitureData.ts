export type FurnitureItem = {
  id: number;
  name: string;
  type: "sofa" | "bed" | "chair" | "table";
  image: string;
  price: number;
  description: string;
  dimensions: string;
  materials: string[];
  colors: string[];
  featured: boolean;
};

export const furnitureData: FurnitureItem[] = [
  {
    id: 1,
    name: "Luxe Cloud Sofa",
    type: "sofa",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80",
    price: 1299,
    description: "Our signature cloud sofa combines plush comfort with sleek design. The deep seats and feather-filled cushions create a luxurious lounging experience, while the clean lines maintain a modern aesthetic.",
    dimensions: "240cm × 95cm × 85cm",
    materials: ["Premium Linen", "Solid Oak", "High-Density Foam"],
    colors: ["Beige", "Navy", "Sage"],
    featured: true
  },
  {
    id: 2,
    name: "Harmony Platform Bed",
    type: "bed",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80",
    price: 899,
    description: "The Harmony Platform Bed features a minimalist design with hidden storage compartments. The solid wood frame provides exceptional durability, while the padded headboard adds comfort for reading or watching TV.",
    dimensions: "220cm × 160cm × 95cm",
    materials: ["Solid Walnut", "Premium Fabric", "Metal Supports"],
    colors: ["Natural Wood", "Walnut", "Ebony"],
    featured: true
  },
  {
    id: 3,
    name: "Oslo Sectional Sofa",
    type: "sofa",
    image: "https://images.unsplash.com/photo-1567016432779-094069958ea5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80",
    price: 1599,
    description: "The Oslo Sectional offers versatile comfort with modular design. Rearrange the pieces to suit your space and needs. The premium upholstery and high-resilience foam ensure years of comfortable use.",
    dimensions: "320cm × 95cm × 85cm",
    materials: ["Performance Fabric", "Kiln-Dried Wood", "Feather-Blend Cushions"],
    colors: ["Charcoal", "Cream", "Dusty Rose"],
    featured: false
  },
  {
    id: 4,
    name: "Serenity Memory Foam Bed",
    type: "bed",
    image: "https://images.unsplash.com/photo-1571508601891-ca5e7a713859?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80",
    price: 1299,
    description: "The Serenity Bed pairs contemporary design with exceptional comfort. The memory foam-padded headboard creates a cozy backdrop, while the floating base design adds a modern touch to any bedroom.",
    dimensions: "225cm × 165cm × 100cm",
    materials: ["Memory Foam", "Engineered Wood", "Premium Upholstery"],
    colors: ["Light Gray", "Dark Gray", "Navy"],
    featured: true
  },
  {
    id: 5,
    name: "Milano Loveseat",
    type: "sofa",
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80",
    price: 899,
    description: "Perfect for smaller spaces, our Milano Loveseat offers the same comfort as our full-sized sofas in a compact package. The tailored silhouette and tapered legs create an elegant profile.",
    dimensions: "160cm × 95cm × 85cm",
    materials: ["Premium Velvet", "Solid Beechwood", "Spring Support System"],
    colors: ["Emerald", "Golden", "Charcoal"],
    featured: false
  },
  {
    id: 6,
    name: "Nordic Storage Bed",
    type: "bed",
    image: "https://images.unsplash.com/photo-1588046130717-0eb0c9a3ba15?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80",
    price: 1099,
    description: "Combining functionality and style, the Nordic Storage Bed features four spacious drawers built into the platform. The clean lines and natural wood finish complement any bedroom decor.",
    dimensions: "215cm × 150cm × 90cm",
    materials: ["Solid Oak", "Engineered Wood", "Metal Hardware"],
    colors: ["Natural Oak", "White Oak", "Dark Oak"],
    featured: false
  },
  {
    id: 7,
    name: "Classic Chesterfield",
    type: "sofa",
    image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80",
    price: 1799,
    description: "Our modern interpretation of the classic Chesterfield sofa features the iconic tufted design with updated proportions for contemporary living. Handcrafted with premium leather that develops a rich patina over time.",
    dimensions: "220cm × 90cm × 80cm",
    materials: ["Full-Grain Leather", "Hardwood Frame", "High-Density Foam"],
    colors: ["Cognac", "Chocolate", "Black"],
    featured: false
  },
  {
    id: 8,
    name: "Vienna Accent Chair",
    type: "chair",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1658&q=80",
    price: 549,
    description: "The Vienna Accent Chair adds a sophisticated touch to any room with its sculptural silhouette and luxurious upholstery. The perfect balance of style and comfort.",
    dimensions: "70cm × 75cm × 80cm",
    materials: ["Premium Velvet", "Solid Beechwood", "High-Density Foam"],
    colors: ["Dusty Rose", "Teal", "Platinum"],
    featured: true
  },
  {
    id: 9,
    name: "Stockholm Coffee Table",
    type: "table",
    image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1760&q=80",
    price: 399,
    description: "The Stockholm Coffee Table combines organic curves with geometric precision. The solid wood construction and natural finish showcase the beautiful grain patterns.",
    dimensions: "120cm × 70cm × 45cm",
    materials: ["Solid Oak", "Tempered Glass", "Brass Accents"],
    colors: ["Natural Oak", "Walnut", "Black"],
    featured: false
  },
  // Add more beds
  {
    id: 10,
    name: "Luxe Canopy Bed",
    type: "bed",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80",
    price: 1599,
    description: "The Luxe Canopy Bed transforms your bedroom into a sanctuary of elegance. The minimalist four-poster design creates a dramatic focal point while maintaining an airy, open feel.",
    dimensions: "220cm × 180cm × 210cm",
    materials: ["Solid Walnut", "Iron Frame", "Premium Linen Headboard"],
    colors: ["Matte Black", "Brass", "Bronze"],
    featured: false
  },
  {
    id: 11,
    name: "Oslo Platform Bed",
    type: "bed",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80",
    price: 899,
    description: "The Oslo Platform Bed combines Scandinavian minimalism with exceptional craftsmanship. The low profile design and warm wood tones create a calming, contemporary aesthetic.",
    dimensions: "215cm × 165cm × 35cm",
    materials: ["Solid Ash", "Engineered Wood", "Natural Oil Finish"],
    colors: ["Natural Ash", "Walnut Stain", "White Oak"],
    featured: false
  },
  // Add more sofas
  {
    id: 12,
    name: "Manhattan Modular Sofa",
    type: "sofa",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80",
    price: 2199,
    description: "The Manhattan Modular Sofa offers unlimited configuration possibilities. Create the perfect arrangement for your space with movable sections that can be rearranged as needed.",
    dimensions: "Varies based on configuration",
    materials: ["Performance Fabric", "Kiln-Dried Hardwood", "High-Resilience Foam"],
    colors: ["Graphite", "Ivory", "Ocean Blue"],
    featured: false
  },
  {
    id: 13,
    name: "Vienna Accent Chair - Leather",
    type: "chair",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1658&q=80",
    price: 649,
    description: "The leather version of our popular Vienna chair features the same elegant silhouette with the added luxury of full-grain leather that develops a beautiful patina over time.",
    dimensions: "70cm × 75cm × 80cm",
    materials: ["Full-Grain Leather", "Solid Beechwood", "High-Density Foam"],
    colors: ["Cognac", "Black", "Caramel"],
    featured: false
  },
  {
    id: 14,
    name: "Marino Dining Table",
    type: "table",
    image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1760&q=80",
    price: 1299,
    description: "The Marino Dining Table brings together natural materials and skilled craftsmanship. The solid wood top showcases the wood's natural grain, supported by a sculptural base.",
    dimensions: "180cm × 90cm × 75cm",
    materials: ["Solid Oak", "Steel Base", "Natural Oil Finish"],
    colors: ["Natural Oak", "Smoked Oak", "Ebony"],
    featured: false
  }
];

export const getFeaturedItems = (): FurnitureItem[] => {
  return furnitureData.filter(item => item.featured);
};

export const getItemsByType = (type: FurnitureItem["type"]): FurnitureItem[] => {
  return furnitureData.filter(item => item.type === type);
};

export const getItemById = (id: number): FurnitureItem | undefined => {
  return furnitureData.find(item => item.id === id);
};
