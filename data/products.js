// Central product data for the whole site.
// Images live in /public/assets/images and are referenced with absolute paths.

export const products = [
  // ---------------- MEN ----------------
  {
    id: "men-1",
    name: "Classic Spring",
    price: 120.0,
    category: "men",
    image: "/assets/images/men-01.jpg",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod kon tempor incididunt ut labore.",
  },
  {
    id: "men-2",
    name: "Air Force 1 X",
    price: 90.0,
    category: "men",
    image: "/assets/images/men-02.jpg",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod kon tempor incididunt ut labore.",
  },
  {
    id: "men-3",
    name: "Love Nana '20",
    price: 150.0,
    category: "men",
    image: "/assets/images/men-03.jpg",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod kon tempor incididunt ut labore.",
  },
  {
    id: "men-4",
    name: "Urban Trail Jacket",
    price: 75.0,
    category: "men",
    image: "/assets/images/men-01.jpg",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod kon tempor incididunt ut labore.",
  },
  {
    id: "men-5",
    name: "Street Runner",
    price: 95.0,
    category: "men",
    image: "/assets/images/men-02.jpg",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod kon tempor incididunt ut labore.",
  },
  {
    id: "men-6",
    name: "Winter Bomber",
    price: 140.0,
    category: "men",
    image: "/assets/images/men-03.jpg",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod kon tempor incididunt ut labore.",
  },

  // ---------------- WOMEN ----------------
  {
    id: "women-1",
    name: "New Green Jacket",
    price: 75.0,
    category: "women",
    image: "/assets/images/women-01.jpg",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiuski smod kon tempor incididunt ut labore.",
  },
  {
    id: "women-2",
    name: "Classic Dress",
    price: 45.0,
    category: "women",
    image: "/assets/images/women-02.jpg",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiuski smod kon tempor incididunt ut labore.",
  },
  {
    id: "women-3",
    name: "Spring Collection",
    price: 130.0,
    category: "women",
    image: "/assets/images/women-03.jpg",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiuski smod kon tempor incididunt ut labore.",
  },
  {
    id: "women-4",
    name: "Casual Blouse",
    price: 55.0,
    category: "women",
    image: "/assets/images/women-01.jpg",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiuski smod kon tempor incididunt ut labore.",
  },
  {
    id: "women-5",
    name: "Evening Gown",
    price: 180.0,
    category: "women",
    image: "/assets/images/women-02.jpg",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiuski smod kon tempor incididunt ut labore.",
  },
  {
    id: "women-6",
    name: "Denim Jacket",
    price: 95.0,
    category: "women",
    image: "/assets/images/women-03.jpg",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiuski smod kon tempor incididunt ut labore.",
  },

  // ---------------- KIDS ----------------
  {
    id: "kids-1",
    name: "School Collection",
    price: 80.0,
    category: "kids",
    image: "/assets/images/kid-01.jpg",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod kon tempor incididunt ut labore.",
  },
  {
    id: "kids-2",
    name: "Summer Cap",
    price: 12.0,
    category: "kids",
    image: "/assets/images/kid-02.jpg",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod kon tempor incididunt ut labore.",
  },
  {
    id: "kids-3",
    name: "Classic Kid",
    price: 30.0,
    category: "kids",
    image: "/assets/images/kid-03.jpg",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod kon tempor incididunt ut labore.",
  },
  {
    id: "kids-4",
    name: "Play Overalls",
    price: 40.0,
    category: "kids",
    image: "/assets/images/kid-01.jpg",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod kon tempor incididunt ut labore.",
  },
  {
    id: "kids-5",
    name: "Rainbow Tee",
    price: 18.0,
    category: "kids",
    image: "/assets/images/kid-02.jpg",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod kon tempor incididunt ut labore.",
  },
  {
    id: "kids-6",
    name: "Little Explorer",
    price: 55.0,
    category: "kids",
    image: "/assets/images/kid-03.jpg",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod kon tempor incididunt ut labore.",
  },
];

export function getProductsByCategory(category) {
  return products.filter((p) => p.category === category);
}

export function getProductById(id) {
  return products.find((p) => p.id === id);
}
