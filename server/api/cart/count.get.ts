import { demoCart } from "~~/server/utils/cartDb";

export default defineEventHandler(() => {
  const totalCount = demoCart.reduce((sum, item) => sum + item.quantity, 0);
  return {
    success: true,
    message: "Cart count retrieved",
    data: totalCount,
  };
});
