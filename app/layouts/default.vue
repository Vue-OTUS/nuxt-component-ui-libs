<template>
  <v-layout :full-height="true">
    <v-navigation-drawer color="surface-variant" permanent></v-navigation-drawer>

    <v-app-bar :order="order" color="grey-lighten-2" title="Application bar" flat>
      <template v-slot:append>
        <v-switch
          v-model="order"
          class="me-2"
          false-value="0"
          label="Toggle order"
          true-value="-1"
          hide-details
          inset
        ></v-switch>
      </template>
    </v-app-bar>

    <v-main class="d-flex align-center justify-center">
      <v-container>
        <slot></slot>
      </v-container>
    </v-main>
  </v-layout>
</template>

<script setup lang="ts">
const order = shallowRef(0);
</script>
