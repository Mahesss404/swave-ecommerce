export default defineEventHandler((event) => {
  return {
    success: true,
    message: "Profile retrieved (Demo Mode)",
    data: {
      id: 1,
      username: "swaverse_demo",
      email: "demo@swave.com",
      phone: "081234567890",
      role: "user",
    },
  };
});
