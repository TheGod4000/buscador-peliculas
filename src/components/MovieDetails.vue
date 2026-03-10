<template>
  <v-dialog :model-value="!!movie" @update:model-value="$emit('close-details')" max-width="700">
    <v-card v-if="movie">
      <v-toolbar color="primary" title="Detalles de la Película">
        <v-btn icon="mdi-close" @click="$emit('close-details')" />
      </v-toolbar>
      <v-card-text>
        <v-row>
          <v-col cols="12" sm="5">
            <v-img :src="movie.Poster" rounded />
          </v-col>
          <v-col cols="12" sm="7">
            <div class="text-h5 font-weight-bold">{{ movie.Title }}</div>
            <v-chip class="my-2" color="amber" label small>{{ movie.imdbRating }}/10</v-chip>
            <p><strong>Sinopsis:</strong> {{ movie.Plot }}</p>
            <p class="mt-2"><strong>Director:</strong> {{ movie.Director }}</p>
            <p><strong>Actores:</strong> {{ movie.Actors }}</p>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script setup>
defineProps(['movie'])
defineEmits(['close-details'])
</script>