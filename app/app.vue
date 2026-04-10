<template>
  <v-app>
    <NuxtLayout :name="layout">
      <NuxtPage />
    </NuxtLayout>
  </v-app>
</template>

<script setup>
const route = useRoute();

const layout = computed(() => {
  if (route.name === "login") {
    return "login";
  }
  return "default";
});
</script>
