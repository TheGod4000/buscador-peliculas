<template>
  <v-app>
    <v-app-bar color="primary" density="compact">
      <v-app-bar-title>🎬 App de Películas</v-app-bar-title>
      <v-spacer></v-spacer>
      <v-btn to="/" text>Inicio</v-btn>
      <v-btn to="/about" text>About</v-btn>
    </v-app-bar>

    <v-main>
      <router-view></router-view>
    </v-main>
  </v-app>
</template>