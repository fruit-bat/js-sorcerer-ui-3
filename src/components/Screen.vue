<template>
  <equipment>
    <div
      ref="screen"
      class="exidy-screen-container"
      tabindex="0"
      title="Click to type on the Sorcerer. Drop a .snp snapshot here to load it."
      :style="{ width: (scale * 512) + 'px', height: (scale * 480) + 'px' }"
      @keydown="keydownHandler"
      @keyup="keyupHandler"
      @blur="blurHandler"
    />
    <template #options>
      <toggle
        v-model="govern"
        class="ma-0"
        label="Limit speed to a real Sorcerer"
      />
      <v-btn
        variant="text"
        size="small"
        :disabled="!govern"
        title="CPU clock speed"
        @click="cycleSpeed"
      >
        {{ 4 * speed }}MHz
      </v-btn>
      <v-btn
        icon
        variant="text"
        size="small"
        :title="sound ? 'Mute sound' : 'Enable sound'"
        @click="toggleSound"
      >
        <v-icon>{{ sound ? 'mdi-volume-high' : 'mdi-volume-off' }}</v-icon>
      </v-btn>
    </template>
    <template #actions>
      <v-btn
        icon
        variant="text"
        size="small"
        :title="running ? 'Pause' : 'Run'"
        @click="running = !running"
      >
        <v-icon>{{ running ? 'mdi-pause' : 'mdi-play' }}</v-icon>
      </v-btn>
      <upload-file-btn
        label="Load snapshot (.snp)"
        accept=".snp,.snap"
        @input="loadSnapshot"
      />
      <v-btn
        icon="mdi-download"
        variant="text"
        size="small"
        title="Save snapshot (.snp)"
        @click="saveSnapshot"
      />
      <v-btn
        icon="mdi-power"
        variant="text"
        size="small"
        title="Reset"
        @click="reset"
      />
    </template>
  </equipment>
</template>

<script>
import emulator from '@/assets/emulator';
import { download, readFile } from '@/assets/files';
import Equipment from './Equipment.vue';
import Toggle from './Toggle.vue';
import UploadFileBtn from './UploadFileBtn.vue';

const SPEEDS = [1, 2, 4];

export default {
  components: {
    Equipment,
    Toggle,
    UploadFileBtn,
  },
  props: {
    scale: {
      type: Number,
      default: 1,
    },
  },
  data: () => ({
    govern: true,
    speed: 1,
    running: true,
    sound: false,
  }),
  watch: {
    govern() {
      emulator.govern(this.govern);
    },
    running() {
      if (this.running) emulator.run();
      else emulator.stop();
    },
  },
  mounted() {
    this.$refs.screen.appendChild(emulator.getCanvas());
  },
  methods: {
    keydownHandler(event) {
      if (emulator.getBrowserKeyboard().keyDown(event)) {
        event.stopPropagation();
        event.preventDefault();
      }
    },
    keyupHandler(event) {
      if (emulator.getBrowserKeyboard().keyUp(event)) {
        event.stopPropagation();
        event.preventDefault();
      }
    },
    blurHandler() {
      // Keys released while the screen did not have focus would otherwise stick
      emulator.getBrowserKeyboard().releaseAll();
    },
    cycleSpeed() {
      this.speed = SPEEDS[(SPEEDS.indexOf(this.speed) + 1) % SPEEDS.length];
      emulator.setSpeed(this.speed);
    },
    toggleSound() {
      this.sound = !this.sound;
      emulator.setSound(this.sound).catch(err => {
        console.error(err);
        this.sound = false;
      });
    },
    reset() {
      emulator.reset();
      this.$refs.screen.focus();
    },
    loadSnapshot(file) {
      readFile(file)
        .then(data => emulator.loadSnapshot(data))
        .then(() => this.$refs.screen.focus())
        .catch(err => console.error(err));
    },
    saveSnapshot() {
      download(emulator.saveSnapshot(), 'sorcerer.snp');
    },
  },
};
</script>

<style>
.exidy-screen-container {
  background-color: #000;
  border: 5px solid #000;
  border-radius: 5px !important;
  box-sizing: content-box;
}
.exidy-screen-container:focus {
  outline: 2px solid #69f0ae;
}
.exidy-screen-container canvas {
  image-rendering: pixelated;
  height: 100%;
  width: 100%;
}
</style>
