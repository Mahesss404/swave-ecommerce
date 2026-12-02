import products from "~/data/products.json";

export default defineEventHandler((event) => {
  const slug = getRouterParam(event, "slug");
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    throw createError({
      statusCode: 404,
      statusMessage: "Product not found",
    });
  }

  const data = {
    id: product.id,
    slug: product.slug,
    name: product.name,
    description: product.description,
    sold: product.sold,
    category: product.category,
    variant: product.variant,
    product_images: product.images,
    review: product.review,
    star: product.star,
  };

  return {
    success: true,
    message: "Product detail retrieved successfully",
    data,
  };
});
