<template>
  <equipment>
    <div class="d-flex align-center pt-0 pb-0 pl-2 pr-2">
      <div class="tape-drive-label">
        Deck {{ unit + 1 }}
      </div>
      <v-spacer />
      <led-indicator
        :on="playing"
        color="green"
      />
      <led-indicator
        :on="recording"
        color="red"
      />
    </div>

    <drop-zone
      @file-for-upload="fileForUpload"
      @url-for-upload="urlForUpload"
    >
      <tape-deck-art
        :loaded="!tapeNotPresent"
        :playing="playing"
        :label="tapeName"
      />
    </drop-zone>

    <template #actions>
      <v-btn
        icon="mdi-pencil"
        variant="text"
        size="small"
        title="Insert a blank tape"
        :disabled="!tapeNotPresent || playing"
        @click="newTape"
      />
      <upload-file-btn
        label="Insert tape from file"
        accept=".tape"
        :disabled="playing"
        @input="fileForUpload"
      />
      <v-btn
        icon="mdi-rewind"
        variant="text"
        size="small"
        title="Rewind"
        :disabled="tapeNotPresent || playing"
        @click="rewind"
      />
      <v-btn
        icon="mdi-download"
        variant="text"
        size="small"
        title="Save tape to file"
        :disabled="tapeNotPresent || playing"
        @click="downloadTape"
      />
      <v-btn
        icon="mdi-eject"
        variant="text"
        size="small"
        title="Eject"
        :disabled="tapeNotPresent || playing"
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
import { ExidyArrayTape } from 'js-sorcerer';
import DropZone from './DropZone.vue';
import TapeDeckArt from './TapeDeckArt.vue';
import LedIndicator from './LedIndicator.vue';
import Equipment from './Equipment.vue';
import UploadFileBtn from './UploadFileBtn.vue';

export default {
  components: {
    DropZone,
    TapeDeckArt,
    LedIndicator,
    Equipment,
    UploadFileBtn,
  },
  props: {
    unit: {
      default: 0,
      type: Number,
    },
  },
  data: () => ({
    tape: null,
    tapeName: '',
    playing: false,
    recording: false,
  }),
  computed: {
    tapeNotPresent() {
      return this.tape === null;
    },
  },
  mounted() {
    this.unregister = registerDevice({
      kind: 'tape',
      order: this.unit,
      isFree: () => this.tapeNotPresent && !this.playing,
      loadUrl: url => this.urlForUpload(url),
    });
    this.withUnit(tapeUnit => {
      tapeUnit.motorListener = playing => { this.playing = playing; };
      tapeUnit.recordListener = recording => { this.recording = recording; };
    });
  },
  beforeUnmount() {
    this.unregister();
    this.withUnit(tapeUnit => {
      tapeUnit.motorListener = null;
      tapeUnit.recordListener = null;
    });
  },
  methods: {
    withUnit(f) {
      return emulator.getTapeSystem().then(ts => f(ts.getUnit(this.unit)));
    },
    attachTape(array, name) {
      // The emulator, not Vue, owns the tape: keep it out of the reactivity system
      const tape = markRaw(new ExidyArrayTape(array));
      return this.withUnit(tapeUnit => {
        tapeUnit.tape = tape;
        this.tape = tape;
        this.tapeName = name;
      });
    },
    newTape() {
      this.attachTape(new Uint8Array(0), 'blank');
    },
    rewind() {
      this.tape.rewind();
    },
    downloadTape() {
      download(this.tape.data, `${this.tapeName || 'tape'}.tape`);
    },
    eject() {
      this.withUnit(tapeUnit => {
        tapeUnit.tape = null;
        this.tape = null;
        this.tapeName = '';
      });
    },
    fileForUpload(file) {
      readFile(file)
        .then(array => this.attachTape(array, baseName(file.name)))
        .catch(err => console.error(err));
    },
    urlForUpload(url) {
      fetchBinary(url)
        .then(array => this.attachTape(array, baseName(url)))
        .catch(err => console.error(err));
    },
  },
};
</script>

<style>
.tape-drive-label {
  width: fit-content;
  margin-top: 6px;
  margin-bottom: 6px;
  background-color: #cca;
  color: black;
  padding: 0 5px;
  border-radius: 3px;
  line-height: 18px;
}
</style>
