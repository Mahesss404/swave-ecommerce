export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const username = body?.username || "user";

  // Kita buat base64 payload JWT palsu yang valid di-decode oleh jwt-decode
  // jwtDecode<{ role: string }>(token)
  let role = "user";
  if (username.toLowerCase().includes("admin")) {
    role = "admin";
  }

  const payloadObj = {
    role,
    username,
    exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7, // 7 hari
  };

  // Encode payload ke base64
  const payloadBase64 = Buffer.from(JSON.stringify(payloadObj)).toString("base64");
  
  // JWT format: header.payload.signature
  const mockToken = `mockheader.${payloadBase64}.mocksignature`;

  return {
    success: true,
    message: "Login successful (Demo Mode)",
    token: mockToken,
    user: {
      username,
      role,
    },
  };
});
