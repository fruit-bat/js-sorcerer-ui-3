<template>
  <div class="d-flex flex-column align-center">
    <div class="d-flex flex-wrap justify-center">
      <div>
        <tape-drive
          :unit="0"
          class="pa-1"
        />
        <tape-drive
          :unit="1"
          class="pa-1"
        />
        <rom-slot class="pa-1" />
      </div>
      <div>
        <screen class="pa-1 mx-auto" />
        <keyboard
          v-if="virtualKeyboard"
          class="pa-1 mx-auto"
        />
      </div>
      <div>
        <floppy-disk-drive
          v-for="unit in 4"
          :key="unit"
          :unit="unit - 1"
          class="pa-1"
        />
      </div>
    </div>

    <div class="d-flex flex-wrap justify-center align-start">
      <tape-box class="pa-1" />
      <floppy-disk-box class="pa-1" />
      <a
        v-for="rom in romPacks"
        :key="rom"
        :href="`rom-packs/${rom}.ROM`"
        class="media-link"
        :title="`Drag '${rom}' onto the ROM slot`"
        @click.prevent
      >
        <rom :label="rom" />
      </a>
    </div>

    <simple-printer
      v-if="centronicsPrinter"
      class="pa-1"
    />
    <mem-viewer
      v-if="memoryViewer"
      class="pa-1"
    />
  </div>
</template>

<script>
import emulator from '@/assets/emulator';
import SimplePrinter from './SimplePrinter.vue';
import FloppyDiskDrive from './FloppyDiskDrive.vue';
import FloppyDiskBox from './FloppyDiskBox.vue';
import Rom from './Rom.vue';
import RomSlot from './RomSlot.vue';
import Screen from './Screen.vue';
import TapeBox from './TapeBox.vue';
import TapeDrive from './TapeDrive.vue';
import MemViewer from './MemViewer.vue';
import Keyboard from './Keyboard.vue';

export default {
  components: {
    FloppyDiskDrive,
    SimplePrinter,
    Rom,
    RomSlot,
    Screen,
    FloppyDiskBox,
    TapeBox,
    TapeDrive,
    MemViewer,
    Keyboard,
  },
  props: {
    centronicsPrinter: {
      default: false,
      type: Boolean,
    },
    memoryViewer: {
      default: false,
      type: Boolean,
    },
    virtualKeyboard: {
      default: false,
      type: Boolean,
    },
  },
  data: () => ({
    romPacks: [
      'Exidy Standard Basic Ver 1.0 (1978)',
    ],
  }),
  mounted() {
    emulator.run();
  },
};
</script>

<style>
.media-link {
  width: fit-content;
  height: fit-content;
  text-decoration: none;
}
</style>
