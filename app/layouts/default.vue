<template>
  <v-layout class="rounded rounded-md border">
    <v-navigation-drawer color="surface-variant" permanent>
      <v-list nav>
        <v-list-item
          prepend-icon="mdi-email"
          title="Inbox"
          value="inbox"
        ></v-list-item>
        <v-list-item
          prepend-icon="mdi-account-supervisor-circle"
          title="Supervisors"
          value="supervisors"
        ></v-list-item>
        <v-list-item
          prepend-icon="mdi-clock-start"
          title="Clock-in"
          value="clockin"
        ></v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-app-bar
      :order="order"
      color="grey-lighten-2"
      title="Application bar"
      flat
    >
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

    <v-main class="d-flex align-center justify-center" height="300">
      <v-container>
        <slot></slot>
      </v-container>
    </v-main>
  </v-layout>
</template>

<script setup lang="ts">
const order = shallowRef(-1);
</script>
