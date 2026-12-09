<template>
  <div class="d-flex flex-column align-center">
    <div
      class="sorcerer-layout"
      :class="layout"
    >
      <div
        ref="left"
        class="sorcerer-side sorcerer-left"
      >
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
      <div
        ref="center"
        class="sorcerer-center"
      >
        <screen class="pa-1" />
        <keyboard
          v-if="virtualKeyboard"
          class="pa-1"
        />
      </div>
      <div
        ref="right"
        class="sorcerer-side sorcerer-right"
      >
        <floppy-disk-drive
          v-for="unit in 4"
          :key="unit"
          :unit="unit - 1"
          class="pa-1"
        />
      </div>
      <media-shelf
        ref="shelf"
        class="sorcerer-shelf"
        :vertical="layout === 'shelf-right'"
      />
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
import MediaShelf from './MediaShelf.vue';
import RomSlot from './RomSlot.vue';
import Screen from './Screen.vue';
import TapeDrive from './TapeDrive.vue';
import MemViewer from './MemViewer.vue';
import Keyboard from './Keyboard.vue';

export default {
  components: {
    FloppyDiskDrive,
    SimplePrinter,
    RomSlot,
    Screen,
    MediaShelf,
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
    // 'shelf-right': everything side by side, the media shelf on the right
    // 'wide': decks and drives beside the screen, the shelf below
    // 'narrow': all stacked
    layout: 'wide',
  }),
  mounted() {
    emulator.run();
    // The screen can change size (zoom, large screen), so watch it as well as the window
    this.resizeObserver = new ResizeObserver(() => this.updateLayout());
    this.resizeObserver.observe(this.$refs.center);
    window.addEventListener('resize', this.updateLayout);
    this.updateLayout();
  },
  beforeUnmount() {
    this.resizeObserver.disconnect();
    window.removeEventListener('resize', this.updateLayout);
  },
  methods: {
    updateLayout() {
      // Put the decks and drives beside the screen if there is room, otherwise below it,
      // and the media shelf in a column on the right if there is room for that too
      const widest = (el) => Math.max(0, ...[...el.children].map(c => c.offsetWidth));
      const available = document.documentElement.clientWidth;
      const wide = widest(this.$refs.left) + this.$refs.center.offsetWidth + widest(this.$refs.right) + 32;
      const shelf = this.$refs.shelf.verticalWidth() + 16;
      if (wide + shelf <= available) this.layout = 'shelf-right';
      else if (wide <= available) this.layout = 'wide';
      else this.layout = 'narrow';
    },
  },
};
</script>

<style>
.sorcerer-layout {
  display: grid;
  grid-template-areas: "left center right" "shelf shelf shelf";
  column-gap: 8px;
  align-items: center;
  justify-items: center;
  justify-content: center;
}
.sorcerer-layout.shelf-right {
  grid-template-areas: "left center right shelf";
  column-gap: 16px;
}
.sorcerer-layout.narrow {
  grid-template-areas: "center" "left" "right" "shelf";
}
.sorcerer-shelf {
  grid-area: shelf;
}
.sorcerer-left {
  grid-area: left;
}
.sorcerer-center {
  grid-area: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.sorcerer-right {
  grid-area: right;
}
.sorcerer-side {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.narrow .sorcerer-side {
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  align-items: flex-start;
}
</style>
