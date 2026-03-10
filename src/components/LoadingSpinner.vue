<template>
  <v-overlay :model-value="loading" class="align-center justify-center" persistent>
    <v-progress-circular color="primary" indeterminate size="64" />
  </v-overlay>
</template>

<script setup>
defineProps(['loading'])
</script>