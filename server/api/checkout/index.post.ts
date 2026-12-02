export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const orderId = `SWV-${Date.now()}`;

  return {
    success: true,
    message: "Checkout created successfully (Demo Mode)",
    data: {
      order_id: orderId,
      snap_token: "demo_snap_token_1234567890",
    },
  };
});
