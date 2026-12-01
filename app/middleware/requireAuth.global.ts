export default defineNuxtRouteMiddleware((to, from) => {
  const { loggedIn, user, session, fetch, clear, openInPopup } =
    useUserSession();

  if (!loggedIn.value && to.name !== "login") {
    return navigateTo({ name: "login" });
  } else if (loggedIn.value && to.name === "login") {
    return navigateTo({ name: "index" });
  }
});
