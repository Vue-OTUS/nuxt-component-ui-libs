<template>
  <v-sheet class="mx-auto" width="300">
    <h1 class="text-headline-medium">Вход</h1>
    <v-form fast-fail validate-on="blur" @submit.prevent="signIn">
      <v-text-field
        v-model="login"
        :rules="loginRules"
        label="Login"
      ></v-text-field>

      <v-text-field
        type="password"
        v-model="password"
        :rules="passwordRules"
        label="Password"
      ></v-text-field>

      <v-btn class="mt-2" type="submit" block>Войти</v-btn>
    </v-form>
  </v-sheet>

  <v-dialog v-model="dialog" width="auto">
    <v-card
      max-width="400"
      prepend-icon="mdi-update"
      :text="errorText"
      title="Вход не удался"
    >
      <template v-slot:actions>
        <v-btn class="ms-auto" text="Ok" @click="dialog = false"></v-btn>
      </template>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import type { SubmitEventPromise } from "vuetify";

const login = ref("");
const loginRules = [
  (value: string) => {
    if (value?.length >= 3) return true;
    return "Login must be at least 3 characters.";
  },
];

const password = ref("");
const passwordRules = [
  (value: string) => {
    if (value?.length >= 2 && value?.length <= 9) return true;
    return "Password length must be within 2 and 9.";
  },
];

const { loggedIn, user, session, fetch, clear, openInPopup } = useUserSession();

const dialog = ref(false);

const router = useRouter();

const errorText = ref("");

async function signIn(event: SubmitEventPromise) {
  const { valid } = await event;
  if (!valid) {
    return;
  }

  $fetch("/api/login", {
    method: "post",
    body: {
      login: login.value,
      password: password.value,
    },
  })
    .then(() => {
      fetch();
      router.push({ name: "index" });
    })
    .catch((res) => {
      dialog.value = true;
      errorText.value = res.response._data.error;
    });
}
</script>
