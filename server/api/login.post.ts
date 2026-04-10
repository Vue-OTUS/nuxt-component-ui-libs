export default defineEventHandler(async (event) => {
  const { login, password } = await readBody(event);

  if (login === "admin" && password === "admin") {
    await setUserSession(event, {
      user: {
        login,
        name: "Super User",
      },
    });

    return { ok: true };
  } else {
    setResponseStatus(event, 401);
    return { error: "wrong credentials" };
  }
});
