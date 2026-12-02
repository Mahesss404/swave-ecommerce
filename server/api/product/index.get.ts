import products from "~/data/products.json";

export default defineEventHandler(() => {
  const data = products.map((item) => ({
    id: item.id,
    slug: item.slug,
    name: item.name,
    price: item.price,
    product_images: item.product_images,
    category: item.category,
    star: item.star,
    sold: item.sold,
  }));

  return {
    success: true,
    message: "Products retrieved successfully",
    data,
  };
});
