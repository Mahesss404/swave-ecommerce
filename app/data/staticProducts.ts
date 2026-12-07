import type { CategoryType } from "~/types/category";
import type { ProductDetailType, ProductType } from "~/types/product";

export const staticCategories: CategoryType[] = [
  {
    category: "Keychain",
    slug: "keychain",
    count: 2,
  },
  {
    category: "Necklace",
    slug: "necklace",
    count: 0,
  },
  {
    category: "Bracelet",
    slug: "bracelet",
    count: 0,
  },
  {
    category: "Earring",
    slug: "earring",
    count: 0,
  },
];

export const staticProducts: ProductType[] = [
  {
    id: 1,
    slug: "black-christmas-edition-keychain",
    name: "Black Christmas Edition - Keychain",
    price: 200000,
    product_images: "/images/mock_black_1.jpg",
    category: "Keychain",
    star: 5,
    sold: 0,
  },
  {
    id: 2,
    slug: "red-christmas-edition-keychain",
    name: "Red Christmas Edition - Keychain",
    price: 200000,
    product_images: "/images/mock_red_1.jpg",
    category: "Keychain",
    star: 5,
    sold: 0,
  },
];

export const staticProductDetails: Record<string, ProductDetailType> = {
  "black-christmas-edition-keychain": {
    id: 1,
    slug: "black-christmas-edition-keychain",
    name: "Black Christmas Edition - Keychain",
    description:
      "Nuesa Black Christmas Edition Keychain — a limited festive companion combining thoughtful engineering, expressive design, and everyday personality.",
    sold: 0,
    category: "Keychain",
    variant: [
      {
        id: 101,
        variant: "Black Christmas Edition",
        price: 200000,
        stock: 20,
      },
    ],
    product_images: [
      {
        id: 1,
        image_path: "/images/mock_black_1.jpg",
      },
      {
        id: 2,
        image_path: "/images/mock_black_2.jpg",
      },
    ],
    review: [],
    star: 5,
  },
  "red-christmas-edition-keychain": {
    id: 2,
    slug: "red-christmas-edition-keychain",
    name: "Red Christmas Edition - Keychain",
    description:
      "Nuesa Red Christmas Edition Keychain — a limited festive companion combining thoughtful engineering, expressive design, and everyday personality.",
    sold: 0,
    category: "Keychain",
    variant: [
      {
        id: 201,
        variant: "Red Christmas Edition",
        price: 200000,
        stock: 20,
      },
    ],
    product_images: [
      {
        id: 3,
        image_path: "/images/mock_red_1.jpg",
      },
    ],
    review: [],
    star: 5,
  },
};
