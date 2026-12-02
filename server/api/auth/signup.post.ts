export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const username = body?.username || "user";

  const payloadObj = {
    role: "user",
    username,
    exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7,
  };

  const payloadBase64 = Buffer.from(JSON.stringify(payloadObj)).toString("base64");
  const mockToken = `mockheader.${payloadBase64}.mocksignature`;

  return {
    success: true,
    message: "Register successful (Demo Mode)",
    token: mockToken,
    user: {
      username,
      role: "user",
    },
  };
});
