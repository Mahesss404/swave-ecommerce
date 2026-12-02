import { addToCart } from "~~/server/utils/cartDb";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { product_id, variant_id, quantity } = body;

  if (!product_id || !variant_id) {
    throw createError({
      statusCode: 400,
      statusMessage: "Product ID and Variant ID are required",
    });
  }

  const item = addToCart(Number(product_id), Number(variant_id), Number(quantity || 1));

  return {
    success: true,
    message: "Product added to cart successfully",
    data: item,
  };
});
