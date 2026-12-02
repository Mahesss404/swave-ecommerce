import { getCartDetails } from "~~/server/utils/cartDb";

export default defineEventHandler(() => {
  const data = getCartDetails();
  return {
    success: true,
    message: "Cart items retrieved successfully",
    data,
  };
});
