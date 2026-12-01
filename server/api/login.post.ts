import * as z from "zod";

const payloadSchema = z.object({
  login: z.string().min(3),
  password: z.string().min(3).max(10),
});

export default defineEventHandler(async (event) => {
  const { login, password } = await readValidatedBody(
    event,
    payloadSchema.parse,
  );

  if (login !== "admin" && password !== "admin") {
    setResponseStatus(event, 401);
    return { ok: false, message: "Проверьте данные для входа" };
  }

  await setUserSession(event, {
    // User data
    user: {
      login,
    },
    // Private data accessible only on server/ routes
    secure: {
      apiToken: "1234567890",
    },
    // Any extra fields for the session data
    loggedInAt: new Date(),
  });

  return { ok: true };
});
