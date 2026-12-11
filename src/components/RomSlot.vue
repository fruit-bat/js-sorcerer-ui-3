<template>
  <equipment>
    <drop-zone
      kind="rom"
      @file-for-upload="fileForUpload"
      @url-for-upload="urlForUpload"
    >
      <rom
        :disabled="romNotPresent"
        :label="romLabel"
      />
    </drop-zone>
    <template #actions>
      <upload-file-btn
        label="Insert ROM pack from file"
        accept=".rom,.ROM,.bin"
        @input="fileForUpload"
      />
      <v-btn
        icon="mdi-download"
        variant="text"
        size="small"
        title="Save ROM pack to file"
        :disabled="romNotPresent"
        @click="downloadRom"
      />
      <v-btn
        icon="mdi-eject"
        variant="text"
        size="small"
        title="Eject"
        :disabled="romNotPresent"
        @click="eject"
      />
    </template>
  </equipment>
</template>

<script>
import { markRaw } from 'vue';
import emulator from '@/assets/emulator';
import { registerDevice } from '@/assets/devices';
import { baseName, download, fetchBinary, readFile } from '@/assets/files';
import { notify } from '@/assets/notify';
import Rom from './Rom.vue';
import DropZone from './DropZone.vue';
import Equipment from './Equipment.vue';
import UploadFileBtn from './UploadFileBtn.vue';

const ROM_PACK_SIZE = 0x2000;

export default {
  components: {
    Rom,
    DropZone,
    Equipment,
    UploadFileBtn,
  },
  data: () => ({
    rom: null,
    romLabel: '',
    loading: false,
  }),
  computed: {
    romNotPresent() {
      return this.rom === null;
    },
  },
  mounted() {
    this.unregister = registerDevice({
      kind: 'rom',
      order: 0,
      // A new ROM pack replaces the one in the slot
      isFree: () => !this.loading,
      loadUrl: (url, label) => this.urlForUpload(url, label),
    });
  },
  beforeUnmount() {
    this.unregister();
  },
  methods: {
    downloadRom() {
      download(this.rom, `${this.romLabel || 'rompack'}.ROM`);
    },
    eject() {
      this.rom = null;
      this.romLabel = '';
      emulator.ejectRom();
    },
    insertRom(array, name) {
      if (array.length !== ROM_PACK_SIZE) {
        throw new Error(`${name} is not a ROM pack: it is ${array.length} bytes, a ROM pack is ${ROM_PACK_SIZE}`);
      }
      this.rom = markRaw(array);
      this.romLabel = name;
      // Like a real Sorcerer, press reset for the monitor to start the ROM pack
      emulator.insertRom(array);
      notify(`ROM pack ${name} inserted: press reset to start it.`);
    },
    fileForUpload(file) {
      this.load(readFile(file), baseName(file.name));
    },
    urlForUpload(url, label) {
      this.load(fetchBinary(url), label || baseName(url));
    },
    load(arrival, name) {
      this.loading = true;
      return arrival
        .then(array => this.insertRom(array, name))
        .catch(err => {
          console.error(err);
          notify(`ROM slot: ${err.message}`);
        })
        .finally(() => { this.loading = false; });
    },
  },
};
</script>
