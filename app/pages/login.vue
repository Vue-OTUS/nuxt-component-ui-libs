<template>
  <div class="flex column justify-center items-center h-screen">
    <h4 ref="h4El">Войти</h4>
    <q-form @submit="signIn" class="q-gutter-md" style="width: 400px">
      <q-input
        ref="loginInput"
        filled
        @update:model-value="checkLoginValidation($event as string)"
        v-model="login"
        label="Login"
        lazy-rules
        :rules="loginRules"
      />

      <q-input
        filled
        clearable
        type="password"
        v-model="password"
        label="Password"
        lazy-rules
        :rules="passwordRules"
      />

      <q-btn type="submit" color="primary" class="w-full" label="Войти" />
    </q-form>
  </div>

  <q-dialog v-model="dialog">
    <q-card>
      <q-card-section>
        <div class="text-h6">Ошибка входа</div>
      </q-card-section>

      <q-card-section class="q-pt-none">
        {{ errorText }}
      </q-card-section>

      <q-card-actions align="right">
        <q-btn flat label="OK" color="primary" v-close-popup />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { type QInput } from "quasar";

const login = ref("");
const loginRules = [
  (value: string) => {
    if (value?.length >= 3) return true;
    return "Login must be at least 3 characters.";
  },
];

const loginInput = useTemplateRef<QInput>("loginInput");

const qwe = useTemplateRef<HTMLHeadingElement>("h4El");
console.log("before mount", qwe.value);

const { data } = await useFetch("/api/data");
console.log("data", data.value);

// useFetch = useAsyncData({url, method, param, etc}.toString(), () => $fetch())

onMounted(() => {
  console.log("after mount", qwe.value?.toString());
});

function checkLoginValidation(newValue: string) {
  loginInput.value?.validate(newValue);
}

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

async function signIn() {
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
