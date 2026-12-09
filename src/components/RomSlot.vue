<template>
  <equipment>
    <drop-zone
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
      isFree: () => true,
      loadUrl: url => this.urlForUpload(url),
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
        console.error(`ROM pack ${name} is ${array.length} bytes, expected ${ROM_PACK_SIZE}`);
        return;
      }
      this.rom = markRaw(array);
      this.romLabel = name;
      // Like a real Sorcerer, press reset for the monitor to start the ROM pack
      emulator.insertRom(array);
    },
    fileForUpload(file) {
      readFile(file)
        .then(array => this.insertRom(array, baseName(file.name)))
        .catch(err => console.error(err));
    },
    urlForUpload(url) {
      fetchBinary(url)
        .then(array => this.insertRom(array, baseName(url)))
        .catch(err => console.error(err));
    },
  },
};
</script>
