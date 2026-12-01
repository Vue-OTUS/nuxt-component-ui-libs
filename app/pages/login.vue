<template>
  <v-sheet class="mx-auto" width="300">
    <h1 class="text-display-small">Войти</h1>
    <v-form fast-fail validate-on="blur" @submit.prevent="signIn">
      <v-text-field v-model="login" :rules="loginRules" label="Login"></v-text-field>

      <v-text-field
        v-model="password"
        type="password"
        :rules="passwordRules"
        label="Password"
      ></v-text-field>

      <v-btn class="mt-2" type="submit" block>Войти</v-btn>
    </v-form>
  </v-sheet>

  <v-dialog v-model="dialog" width="auto">
    <v-card max-width="400" prepend-icon="mdi-update" :text="dialogText" title="Проблема с входом">
      <template v-slot:actions>
        <v-btn class="ms-auto" text="Ok" @click="dialog = false"></v-btn>
      </template>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import type { SubmitEventPromise } from "vuetify";

definePageMeta({
  layout: "login",
});

useSeoMeta({
  title: "Войти",
});

const login = ref("");
const loginRules = [
  (value: string) => {
    if (value?.length >= 3) return true;
    return "First name must be at least 3 characters.";
  },
];

const password = ref("");
const passwordRules = [
  (value: string) => {
    if (value?.length >= 3 && value.length <= 10) return true;
    return "Password length must be within 3 and 10.";
  },
];

const { loggedIn, user, session, fetch, clear, openInPopup } = useUserSession();

const router = useRouter();

const dialog = ref(false);
const dialogText = ref("");

async function signIn(event: SubmitEventPromise) {
  event.preventDefault();
  const { valid } = await event;

  if (!valid) {
    return;
  }

  await $fetch("/api/login", {
    method: "POST",
    body: {
      login: login.value,
      password: password.value,
    },
  })
    .then(async () => {
      await fetch();
      router.push({ name: "index" });
    })
    .catch((err) => {
      dialogText.value = err.response._data.message;
      dialog.value = true;
    });
}
</script>
