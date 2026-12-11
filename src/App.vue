<template>
  <v-app>
    <v-navigation-drawer
      v-model="drawer"
      temporary
    >
      <v-list>
        <v-list-item
          prepend-icon="mdi-cog"
          title="Settings"
        />
        <v-list-item>
          <v-switch
            v-model="centronicsPrinter"
            label="Centronics printer"
            color="primary"
            hide-details
          />
        </v-list-item>
        <v-list-item>
          <v-switch
            v-model="memoryViewer"
            label="Memory viewer"
            color="primary"
            hide-details
          />
        </v-list-item>
        <v-list-item>
          <v-switch
            v-model="virtualKeyboard"
            label="Virtual keyboard"
            color="primary"
            hide-details
          />
        </v-list-item>
        <v-divider />
        <v-list-subheader>Info sheets</v-list-subheader>
        <v-list-item
          v-for="sheet in infoSheets"
          :key="sheet.id"
          :prepend-icon="sheet.icon"
          :title="sheet.title"
          @click="openSheet = sheet; drawer = false"
        />
      </v-list>
    </v-navigation-drawer>

    <v-app-bar>
      <v-app-bar-nav-icon @click="drawer = !drawer" />
      <v-app-bar-title class="text-headline-small">
        <span>Exidy</span>
        <span class="pl-2 font-weight-light">Sorcerer Computer</span>
      </v-app-bar-title>
    </v-app-bar>

    <v-main class="sorcerer-main">
      <v-container fluid>
        <sorcerer
          :centronics-printer="centronicsPrinter"
          :memory-viewer="memoryViewer"
          :virtual-keyboard="virtualKeyboard"
        />
      </v-container>
    </v-main>

    <info-sheet
      :sheet="openSheet"
      @close="openSheet = null"
    />

    <v-snackbar
      v-model="notice.show"
      :timeout="4000"
    >
      {{ notice.text }}
    </v-snackbar>
  </v-app>
</template>

<script>
import Sorcerer from './components/Sorcerer.vue';
import InfoSheet from './components/InfoSheet.vue';
import infoSheets from './assets/infoSheets';
import { notice } from './assets/notify';

export default {
  name: 'App',
  components: {
    Sorcerer,
    InfoSheet,
  },
  data() {
    return {
      drawer: false,
      centronicsPrinter: false,
      memoryViewer: false,
      virtualKeyboard: true,
      notice,
      infoSheets,
      openSheet: null,
    };
  },
};
</script>

<style>
.sorcerer-main {
  background-color: darkslategrey;
}
</style>
