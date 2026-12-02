import products from "~/data/products.json";

export default defineEventHandler((event) => {
  const slug = getRouterParam(event, "slug");
  const filtered = products.filter((item) => item.slug !== slug);

  // Ambil maksimal 4 produk rekomendasi
  const data = filtered.slice(0, 4).map((item) => ({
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
    message: "Recommended products retrieved successfully",
    data,
  };
});
