<template>
  <h1>Привет, {{ user?.login ?? "Незнакомец" }}</h1>
  <pre>{{ data }}</pre>
  <v-btn @click="logout">Выйти</v-btn>
</template>

<script setup lang="ts">
const { data } = await useFetch("/api/data");

const { loggedIn, user, session, fetch, clear, openInPopup } = useUserSession();

const router = useRouter();

async function logout() {
  await clear();

  router.push({ name: "login" });
}
</script>
