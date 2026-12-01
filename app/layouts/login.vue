<template>
  <v-layout :full-height="true" style="height: 100vh">
    <v-main class="d-flex align-center justify-center">
      <v-container>
        <slot></slot>
      </v-container>
    </v-main>
  </v-layout>
</template>

<script setup lang="ts"></script>
