import products from "~/data/products.json";
import { slugify } from "~/lib/utils";

export default defineEventHandler(() => {
  const categoryCountMap = new Map<string, number>();

  for (const product of products) {
    const current = categoryCountMap.get(product.category) || 0;
    categoryCountMap.set(product.category, current + 1);
  }

  const data = Array.from(categoryCountMap.entries()).map(
    ([category, count]) => ({
      category,
      slug: slugify(category),
      count,
    })
  );

  return {
    success: true,
    message: "Categories retrieved successfully",
    data,
  };
});
