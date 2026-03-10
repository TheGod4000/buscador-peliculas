<template>
  <v-card class="pa-4" elevation="2" color="#1E1E1E"> <v-card-title class="text-h6 white--text">
      <v-icon start color="grey">mdi-magnify</v-icon> Buscar Películas
    </v-card-title>
    
    <v-form @submit.prevent="submitSearch">
      <v-text-field
        v-model="form.query"
        label="Título de la película"
        variant="filled"
        bg-color="#323945"
        dark
      />

      <v-select
        v-model="form.type"
        :items="types"
        item-title="text"
        item-value="value"
        label="Tipo"
        variant="filled"
        bg-color="#2A2A2A"
      />

      <v-text-field
        v-model="form.year"
        label="Año"
        variant="filled"
        bg-color="#2A2A2A"
        type="number"
      />

      <v-btn
        type="submit"
        color="#2196F3"
        block
        class="mt-4 text-white"
        prepend-icon="mdi-magnify"
      >
        BUSCAR
      </v-btn>

      <v-btn
        variant="outlined"
        color="#4DB6AC"
        block
        class="mt-2"
        prepend-icon="mdi-close"
        @click="clear"
      >
        LIMPIAR
      </v-btn>
    </v-form>
  </v-card>
</template>

<script setup>
import { reactive } from 'vue'

const emit = defineEmits(['search-movies', 'clear-results'])

const types = [
  { text: 'Película', value: 'movie' },
  { text: 'Serie', value: 'series' },
  { text: 'Episodio', value: 'episode' }
]

const form = reactive({
  query: '',
  type: 'movie',
  year: ''
})

const submitSearch = () => {
  if (form.query.trim()) {
    emit('search-movies', { ...form })
  }
}

const clear = () => {
  form.query = ''
  form.type = 'movie'
  form.year = ''
  emit('clear-results')
}
</script>