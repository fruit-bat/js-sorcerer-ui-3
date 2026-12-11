<template>
  <equipment>
    <drop-zone
      kind="disk"
      @file-for-upload="fileForUpload"
      @url-for-upload="urlForUpload"
    >
      <div class="floppy-disk-drive">
        <div class="floppy-drive-letter">
          {{ driveLetter }}:
        </div>
        <img
          v-if="diskNotPresent"
          src="@/assets/sa-400-open.svg"
          width="140"
          height="90"
          draggable="false"
          alt="Empty disk drive"
        >
        <img
          v-else
          src="@/assets/sa-400-closed.svg"
          width="140"
          height="90"
          draggable="false"
          alt="Loaded disk drive"
        >
        <div class="floppy-drive-leds">
          <led-indicator
            :on="driveActive && ledLit"
            color="green"
          />
          <led-indicator
            :on="driveWriting"
            color="red"
          />
        </div>
        <div
          v-if="!diskNotPresent"
          class="floppy-disk-name"
        >
          {{ diskName }}
        </div>
      </div>
    </drop-zone>

    <template #actions>
      <v-btn
        icon="mdi-pencil"
        variant="text"
        size="small"
        title="Insert a blank disk"
        :disabled="!diskNotPresent || driveActive"
        @click="newDisk"
      />
      <upload-file-btn
        label="Insert disk from file"
        accept=".dsk"
        :disabled="driveActive"
        @input="fileForUpload"
      />
      <v-btn
        icon="mdi-download"
        variant="text"
        size="small"
        title="Save disk to file"
        :disabled="diskNotPresent || driveActive"
        @click="downloadDisk"
      />
      <v-btn
        icon="mdi-eject"
        variant="text"
        size="small"
        title="Eject"
        :disabled="diskNotPresent || driveActive"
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
import { blankDisk } from '@/assets/blankDisk';
import { ExidyArrayDisk, DISK_SIZE_BYTES } from 'js-sorcerer';
import DropZone from './DropZone.vue';
import LedIndicator from './LedIndicator.vue';
import Equipment from './Equipment.vue';
import UploadFileBtn from './UploadFileBtn.vue';

export default {
  components: {
    DropZone,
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
    diskArray: null,
    diskName: '',
    driveActive: false,
    driveWriting: false,
    // A disk is on its way: the drive is not free for another
    loading: false,
    // Flickers off and on while the drive is reading
    ledLit: true,
  }),
  computed: {
    driveLetter() {
      return 'ABCD'.charAt(this.unit);
    },
    diskNotPresent() {
      return this.diskArray === null;
    },
  },
  mounted() {
    this.unregister = registerDevice({
      kind: 'disk',
      order: this.unit,
      isFree: () => this.diskNotPresent && !this.driveActive && !this.loading,
      loadUrl: (url, label) => this.urlForUpload(url, label),
    });
    this.withDrive(drive => {
      drive.motorListener = active => {
        this.driveActive = active;
        if (active) this.startFlicker(drive);
        else this.stopFlicker();
      };
      drive.writeListener = writing => { this.driveWriting = writing; };
    });
  },
  beforeUnmount() {
    this.stopFlicker();
    this.unregister();
    this.withDrive(drive => {
      drive.motorListener = null;
      drive.writeListener = null;
    });
  },
  methods: {
    startFlicker(drive) {
      if (this.flickerTimer) return;
      let lastCount = drive.readCount;
      this.flickerTimer = setInterval(() => {
        const reading = drive.readCount !== lastCount;
        lastCount = drive.readCount;
        this.ledLit = reading ? Math.random() < 0.6 : true;
      }, 60);
    },
    stopFlicker() {
      clearInterval(this.flickerTimer);
      this.flickerTimer = null;
      this.ledLit = true;
    },
    withDrive(f) {
      return emulator.getDiskSystem().then(ds => f(ds.getDiskDrive(this.unit)));
    },
    attachDisk(array, name) {
      if (array.length !== DISK_SIZE_BYTES) {
        throw new Error(`${name} is not a disk image: it is ${array.length} bytes, a disk is ${DISK_SIZE_BYTES}`);
      }
      // The emulator, not Vue, owns the disk image: keep it out of the reactivity system
      const raw = markRaw(array);
      const disk = new ExidyArrayDisk(raw);
      return this.withDrive(drive => {
        drive.insert(disk);
        this.diskArray = raw;
        this.diskName = name;
      });
    },
    newDisk() {
      this.attachDisk(blankDisk(), 'blank');
    },
    downloadDisk() {
      download(this.diskArray, `${this.diskName || 'disk'}.dsk`);
    },
    eject() {
      this.withDrive(drive => {
        drive.eject();
        this.diskArray = null;
        this.diskName = '';
      });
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
        .then(array => this.attachDisk(array, name))
        .catch(err => {
          console.error(err);
          notify(`Drive ${this.driveLetter}: ${err.message}`);
        })
        .finally(() => { this.loading = false; });
    },
  },
};
</script>

<style>
.floppy-disk-drive {
  width: fit-content;
  margin: 0 auto;
  padding-left: 10px;
  padding-right: 10px;
  border-radius: 3px;
  background-color: #444;
  position: relative;
  user-select: none;
}
.floppy-drive-letter {
  position: absolute;
  top: 10px;
  background-color: #cca;
  color: black;
  padding: 0 5px;
  border-radius: 3px;
}
.floppy-drive-leds {
  position: absolute;
  bottom: 12px;
}
.floppy-disk-name {
  position: absolute;
  bottom: 10px;
  right: 14px;
  max-width: 80px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: #ddd;
  font-size: 11px;
}
</style>
