
export type Category = "men" | "women" | "kids";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
  description: string;
}

export interface ColorOption {
  name: string;
  hex: string;
}

export interface ProductVariants {
  colors: ColorOption[];
  sizes: string[];
}

export const products: Product[] = [
  {
    id: "men-1",
    name: "Classic Spring",
    price: 120.0,
    category: "men",
    image: "/assets/images/men-01.jpg",
    description:
      "A lightweight spring essential cut from breathable cotton twill, tailored for mild days and layering when evenings turn cool.",
  },
  {
    id: "men-2",
    name: "Air Force 1 X",
    price: 90.0,
    category: "men",
    image: "/assets/images/men-02.jpg",
    description:
      "Court-inspired sneakers with a padded collar, cushioned insole, and a grippy rubber outsole built for all-day city wear.",
  },
  {
    id: "men-3",
    name: "Love Nana '20",
    price: 150.0,
    category: "men",
    image: "/assets/images/men-03.jpg",
    description:
      "A limited-edition graphic piece from the 2020 drop, printed on soft combed cotton with a relaxed, true-to-size fit.",
  },
  {
    id: "men-4",
    name: "Urban Trail Jacket",
    price: 75.0,
    category: "men",
    image: "/assets/images/men-01.jpg",
    description:
      "A water-resistant shell jacket with zippered pockets and adjustable cuffs, ready for commutes and weekend trails alike.",
  },
  {
    id: "men-5",
    name: "Street Runner",
    price: 95.0,
    category: "men",
    image: "/assets/images/men-02.jpg",
    description:
      "Featherweight running shoes with responsive foam midsoles and breathable mesh uppers that move from track to street.",
  },
  {
    id: "men-6",
    name: "Winter Bomber",
    price: 140.0,
    category: "men",
    image: "/assets/images/men-03.jpg",
    description:
      "An insulated bomber with a quilted lining, ribbed cuffs, and a storm collar that locks out wind on the coldest days.",
  },

  {
    id: "women-1",
    name: "New Green Jacket",
    price: 75.0,
    category: "women",
    image: "/assets/images/women-01.jpg",
    description:
      "A fresh take on the everyday jacket in a rich green hue, with a cropped silhouette and soft brushed lining.",
  },
  {
    id: "women-2",
    name: "Classic Dress",
    price: 45.0,
    category: "women",
    image: "/assets/images/women-02.jpg",
    description:
      "A timeless midi dress in flowing viscose with a flattering waist tie, easy to dress up or down for any occasion.",
  },
  {
    id: "women-3",
    name: "Spring Collection",
    price: 130.0,
    category: "women",
    image: "/assets/images/women-03.jpg",
    description:
      "The standout piece of the season: airy fabrics, soft pastel tones, and delicate stitching details throughout.",
  },
  {
    id: "women-4",
    name: "Casual Blouse",
    price: 55.0,
    category: "women",
    image: "/assets/images/women-01.jpg",
    description:
      "A relaxed blouse in crinkle-textured fabric with rolled sleeves and mother-of-pearl buttons for effortless styling.",
  },
  {
    id: "women-5",
    name: "Evening Gown",
    price: 180.0,
    category: "women",
    image: "/assets/images/women-02.jpg",
    description:
      "A floor-length gown with subtle draping and a concealed side zip, designed to catch the light at every turn.",
  },
  {
    id: "women-6",
    name: "Denim Jacket",
    price: 95.0,
    category: "women",
    image: "/assets/images/women-03.jpg",
    description:
      "A wardrobe staple in rigid indigo denim that breaks in beautifully, with classic chest pockets and a slightly cropped fit.",
  },

  {
    id: "kids-1",
    name: "School Collection",
    price: 80.0,
    category: "kids",
    image: "/assets/images/kid-01.jpg",
    description:
      "A durable school-ready set in easy-wash fabric, with reinforced knees and an adjustable waist for growing kids.",
  },
  {
    id: "kids-2",
    name: "Summer Cap",
    price: 12.0,
    category: "kids",
    image: "/assets/images/kid-02.jpg",
    description:
      "A breathable cotton cap with an adjustable strap and curved brim to keep the sun out of little eyes.",
  },
  {
    id: "kids-3",
    name: "Classic Kid",
    price: 30.0,
    category: "kids",
    image: "/assets/images/kid-03.jpg",
    description:
      "A timeless everyday outfit in soft organic cotton, gentle on sensitive skin and tough enough for the playground.",
  },
  {
    id: "kids-4",
    name: "Play Overalls",
    price: 40.0,
    category: "kids",
    image: "/assets/images/kid-01.jpg",
    description:
      "Roomy overalls with plenty of pockets and easy snap closures, made for climbing, digging, and everything in between.",
  },
  {
    id: "kids-5",
    name: "Rainbow Tee",
    price: 18.0,
    category: "kids",
    image: "/assets/images/kid-02.jpg",
    description:
      "A cheerful tee with a vibrant rainbow print on pre-shrunk jersey cotton that stays soft wash after wash.",
  },
  {
    id: "kids-6",
    name: "Little Explorer",
    price: 55.0,
    category: "kids",
    image: "/assets/images/kid-03.jpg",
    description:
      "An adventure-ready set with stain-resistant fabric and comfy stretch panels, built for kids who never sit still.",
  },
];

export const variantsByCategory: Record<Category, ProductVariants> = {
  men: {
    colors: [
      { name: "Charcoal", hex: "#36454F" },
      { name: "Navy", hex: "#1F2A44" },
      { name: "Olive", hex: "#6B6B47" },
      { name: "Sand", hex: "#D6C7A1" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  women: {
    colors: [
      { name: "Black", hex: "#111111" },
      { name: "Rose", hex: "#E8B4B8" },
      { name: "Cream", hex: "#F5F0E1" },
      { name: "Forest", hex: "#3E5C4B" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  kids: {
    colors: [
      { name: "Sky Blue", hex: "#4A90D9" },
      { name: "Red", hex: "#D9534F" },
      { name: "Yellow", hex: "#F0C93B" },
      { name: "White", hex: "#FFFFFF" },
    ],
    sizes: ["2Y", "4Y", "6Y", "8Y", "10Y"],
  },
};

export function getVariantsForProduct(product: Product): ProductVariants {
  return variantsByCategory[product.category] ?? { colors: [], sizes: [] };
}

export function getProductsByCategory(category: Category): Product[] {
  return products.filter((p) => p.category === category);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
