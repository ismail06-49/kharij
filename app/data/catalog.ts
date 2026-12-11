export const categories = [
  {
    slug: "jogging-pants",
    name: "Jogging-Pants",
    count: "07",
    image:
      "/category/ChatGPT Image Dec 10, 2026, 04_10_21 PM-4.png",
    description: "Street-ready joggers made for comfort and everyday movement.",
  },
  {
    slug: "hoodies",
    name: "HOODIES",
    count: "03",
    image:
      "/category/ChatGPT Image Dec 10, 2026, 04_10_20 PM-3.png",
    description: "Heavy layers made to break the pattern.",
  },
  {
    slug: "sweatshirts",
    name: "SWEATSHIRTS",
    count: "06",
    image:
      "/category/Hero image placeholder.png",
    description: "Statement crewnecks for everyday rotation.",
  },
  {
    slug: "hat",
    name: "HAT",
    count: "04",
    image:
      "/category/ChatGPT Image Dec 10, 2026, 04_10_18 PM-2.png",
    description: "KHARIJ wall art that brings streetwear attitude into your space.",
  },
  {
    slug: "wall-art",
    name: "WALL ART",
    count: "04",
    image:
      "/category/ChatGPT Image Dec 10, 2026, 04_10_22 PM-5.png",
    description: "Finish your look with KHARIJ headwear.",
  },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  category: CategorySlug;
};

export const products: Product[] = [
  {
    id: "everyones-weird-tee",
    name: "EVERYONE'S WEIRD TEE",
    price: 229,
    image: "/Kharej Streetwear Against Concrete.png",
    category: "sweatshirts",
  },
  {
    id: "everyones-weird-hoodie",
    name: "EVERYONE'S WEIRD HOODIE",
    price: 259,
    image: "/Kharīj Streetwear_ Break the Pattern.png",
    category: "hoodies",
  },
  {
    id: "heaven-can-wait-tee",
    name: "HEAVEN CAN WAIT TEE",
    price: 229,
    image: "/Urban Streetwear Underpass Editorial.png",
    category: "jogging-pants",
  },
  {
    id: "back-of-the-brain",
    name: "BACK OF THE BRAIN",
    price: 129,
    image: "/Streetwear Portrait with Arabic Logo.png",
    category: "hat",
  },
  {
    id: "wall-art",
    name: "WALL ART",
    price: 189,
    image: "/Tableau - Kharij_40x60_mockup.jpeg",
    category: "wall-art",
  },
];
