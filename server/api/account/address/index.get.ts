export default defineEventHandler(() => {
  return {
    success: true,
    message: "Addresses retrieved successfully (Demo Mode)",
    data: [
      {
        id: 1,
        label: "Rumah Utama",
        recipient_name: "Swavers Demo",
        phone_number: "08123456789",
        full_address: "Jl. Sudirman No. 42, Kebayoran Baru, Jakarta Selatan",
        is_default: true,
      }
    ],
  };
});
