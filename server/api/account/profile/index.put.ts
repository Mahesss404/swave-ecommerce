export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  return {
    success: true,
    message: "Profile updated successfully (Demo Mode)",
    data: body,
  };
});
