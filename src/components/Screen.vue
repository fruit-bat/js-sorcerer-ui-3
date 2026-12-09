<template>
  <equipment>
    <div class="exidy-screen-frame">
      <div
        ref="screen"
        class="exidy-screen-container"
        tabindex="0"
        :style="{ width: width + 'px', height: height + 'px' }"
        @keydown="keydownHandler"
        @keyup="keyupHandler"
        @focus="focused = true"
        @blur="blurHandler"
      />
      <div
        v-if="!focused"
        class="exidy-screen-hint"
      >
        Click the screen to type &middot; drop a .snp snapshot here to load it
      </div>
    </div>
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
        :title="large ? 'Smaller screen' : 'Larger screen'"
        @click="large = !large"
      >
        <v-icon>{{ large ? 'mdi-magnify-minus-outline' : 'mdi-magnify-plus-outline' }}</v-icon>
      </v-btn>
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
  data: () => ({
    width: 512,
    height: 480,
    large: false,
    focused: false,
    govern: true,
    speed: 1,
    running: true,
    sound: false,
  }),
  watch: {
    large() {
      this.updateSize();
    },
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
    this.updateSize();
    // Page zoom and moving between monitors change the device pixel ratio
    window.addEventListener('resize', this.updateSize);
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.updateSize);
  },
  methods: {
    updateSize() {
      // The Sorcerer screen is 512 x 240 pixels, shown with each line doubled.
      // Use a whole number of device pixels per Sorcerer pixel: anything else
      // drops or smears pixel columns and makes the characters hard to read.
      const dpr = window.devicePixelRatio || 1;
      const preferred = this.large ? 1024 : 512;
      const available = Math.max(256, window.innerWidth - 48);
      let k = Math.max(1, Math.round(dpr * preferred / 512));
      while (k > 1 && k * 512 / dpr > available) --k;
      this.width = k * 512 / dpr;
      this.height = this.width * 480 / 512;
    },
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
      this.focused = false;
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
.exidy-screen-frame {
  position: relative;
}
.exidy-screen-hint {
  position: absolute;
  left: 50%;
  bottom: 14px;
  transform: translateX(-50%);
  padding: 2px 10px;
  border-radius: 10px;
  background-color: rgba(255, 255, 255, 0.15);
  color: #ccc;
  font-size: 12px;
  white-space: nowrap;
  pointer-events: none;
}
.exidy-screen-container {
  background-color: #000;
  border: 5px solid #000;
  border-radius: 5px !important;
  box-sizing: content-box;
}
.exidy-screen-container:focus {
  outline: 2px solid #9e3d2b;
}
.exidy-screen-container canvas {
  image-rendering: pixelated;
  height: 100%;
  width: 100%;
}
</style>
