<template>
  <div
    class="media-shelf"
    :class="{ vertical }"
  >
    <div
      v-if="vertical"
      class="media-shelf-title"
    >
      Media shelf
      <div class="media-shelf-hint">
        Click to insert, or drag onto a deck, drive or the ROM slot
      </div>
    </div>
    <div
      v-else
      class="media-shelf-title"
    >
      Media shelf &mdash; click to insert, or drag onto a deck, drive or the ROM slot
    </div>
    <div
      ref="items"
      class="media-shelf-items"
    >
      <a
        v-for="tape in tapes"
        :key="tape.file"
        :href="`tapes/${tape.file}`"
        class="media-link"
        :title="`Insert tape '${tape.label}'`"
        @click.prevent="insert('tape', `tapes/${tape.file}`, tape.label)"
        @dragstart="drag($event, 'tape', `tapes/${tape.file}`, tape.label)"
      >
        <tape
          class="pa-1"
          :label="tape.label"
        />
      </a>
      <a
        v-for="disk in disks"
        :key="disk.file"
        :href="`disks/${disk.file}`"
        class="media-link"
        :title="`Insert disk '${disk.label}'`"
        @click.prevent="insert('disk', `disks/${disk.file}`, disk.label)"
        @dragstart="drag($event, 'disk', `disks/${disk.file}`, disk.label)"
      >
        <floppy-disk
          class="pa-1"
          :label="disk.label"
        />
      </a>
      <a
        v-for="rom in roms"
        :key="rom"
        :href="`rom-packs/${rom}.ROM`"
        class="media-link"
        :title="`Insert ROM pack '${rom}'`"
        @click.prevent="insert('rom', `rom-packs/${rom}.ROM`, rom)"
        @dragstart="drag($event, 'rom', `rom-packs/${rom}.ROM`, rom)"
      >
        <rom
          class="pa-1"
          :label="rom"
        />
      </a>
    </div>
  </div>
</template>

<script>
import { insertMedia } from '@/assets/devices';
import { startMediaDrag } from '@/assets/media';
import { notify } from '@/assets/notify';
import Tape from './Tape.vue';
import FloppyDisk from './FloppyDisk.vue';
import Rom from './Rom.vue';

const FULL = {
  tape: 'Both tape decks are in use: eject a tape first.',
  disk: 'All disk drives are in use: eject a disk first.',
  rom: 'The ROM slot is busy loading a ROM pack.',
};

export default {
  components: {
    Tape,
    FloppyDisk,
    Rom,
  },
  props: {
    vertical: {
      type: Boolean,
      default: false,
    },
  },
  data: () => ({
    tapes: [
      { file: 'eliza.tape', label: 'eliza' },
      { file: 'kadath.tape', label: 'kadath' },
      { file: 'chomp.tape', label: 'chomp' },
      { file: 'galx.tape', label: 'galx' },
    ],
    disks: [
      { file: 'bootable.dsk', label: 'CP/M boot' },
      { file: 'utils.dsk', label: 'CP/M utils' },
      { file: 'programs.dsk', label: 'programs' },
    ],
    roms: [
      'Exidy Standard Basic Ver 1.0 (1978)',
    ],
  }),
  methods: {
    /** Width the shelf needs as a column: two items side by side, plus padding. */
    verticalWidth() {
      const widest = Math.max(0, ...[...this.$refs.items.children].map(c => c.offsetWidth));
      return 2 * widest + 24;
    },
    insert(kind, url, label) {
      // The device says when the media is in, or why it is not
      if (!insertMedia(kind, url, label)) notify(FULL[kind]);
    },
    drag(event, kind, url, label) {
      startMediaDrag(event, kind, url, label);
    },
  },
};
</script>

<style>
.media-shelf {
  margin-top: 12px;
  padding: 6px 12px 10px;
  border-radius: 10px;
  background-color: rgba(0, 0, 0, 0.2);
}
.media-shelf.vertical {
  margin-top: 0;
}
.media-shelf-title {
  text-align: center;
  color: #cfd8dc;
  font-size: 13px;
  margin-bottom: 4px;
}
.media-shelf-hint {
  font-size: 11px;
  color: #90a4ae;
  max-width: 260px;
  margin: 0 auto;
}
.media-shelf-items {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
}
.vertical .media-shelf-items {
  display: grid;
  grid-template-columns: auto auto;
  justify-items: center;
}
.media-link {
  width: fit-content;
  height: fit-content;
  text-decoration: none;
  transition: transform 0.1s;
}
.media-link:hover {
  transform: translateY(-3px);
}
</style>
