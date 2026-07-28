<template>
  <v-app>
    <v-container class="fill-height justify-center align-center">
      <v-card class="pa-5 text-center" max-width="400" elevation="5">
        <v-icon color="primary" size="64" class="mb-3">
          mdi-checkbox-marked-circle-outline
        </v-icon>
        
        <v-card-title class="text-h5">
          Vuetify 動作確認！
        </v-card-title>
        
        <v-card-text>
          無事に Vuetify が Nuxt 3 に導入されました🎉
        </v-card-text>

        <v-card-actions class="justify-center">
          <v-btn color="primary" variant="elevated">
            Vuetify ボタン
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-container>
  </v-app>
</template>