<template>
  <h1>Привет, {{ user?.name ?? "Пользователь" }}!</h1>
  <v-btn prepend-icon="$vuetify" variant="tonal" @click="logout"> Выход </v-btn>
</template>

<script setup lang="ts">
const { loggedIn, user, session, fetch, clear, openInPopup } = useUserSession();

const router = useRouter();

function logout() {
  clear();
  router.push({ name: "login" });
}
</script>
