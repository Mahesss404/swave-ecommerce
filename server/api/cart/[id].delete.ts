import { deleteCartItem } from "~~/server/utils/cartDb";

export default defineEventHandler((event) => {
  const id = getRouterParam(event, "id");
  const success = deleteCartItem(Number(id));

  if (!success) {
    throw createError({
      statusCode: 404,
      statusMessage: "Cart item not found",
    });
  }

  return {
    success: true,
    message: "Cart item deleted successfully",
  };
});
