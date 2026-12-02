import { updateCartQuantity } from "~~/server/utils/cartDb";

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");
  const body = await readBody(event);
  const { quantity } = body;

  const item = updateCartQuantity(Number(id), Number(quantity));

  return {
    success: true,
    message: "Cart quantity updated successfully",
    data: item,
  };
});
