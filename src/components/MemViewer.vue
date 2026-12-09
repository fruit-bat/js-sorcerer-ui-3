<template>
  <equipment>
    <div class="memory-view">
      <pre
        v-for="row in rows"
        :key="row"
        :class="(row & 1) === 1 ? 'odd' : 'even'"
      >{{ makeRow(row - 1) }}</pre>
    </div>
    <template #options>
      <v-text-field
        v-model="startText"
        class="memory-start"
        label="Start (hex)"
        density="compact"
        variant="outlined"
        hide-details
        spellcheck="false"
        :error="start === null"
        @keydown.enter="getMem"
      />
    </template>
    <template #actions>
      <v-btn
        icon="mdi-refresh"
        variant="text"
        size="small"
        title="Refresh"
        @click="getMem"
      />
    </template>
  </equipment>
</template>

<script>
import emulator from '@/assets/emulator';
import Equipment from './Equipment.vue';

export default {
  components: {
    Equipment,
  },
  data: () => ({
    mem: null,
    startText: '0100',
    length: 0x1000,
  }),
  computed: {
    start() {
      return /^[0-9a-f]{1,4}$/i.test(this.startText.trim()) ? parseInt(this.startText, 16) : null;
    },
    rows() {
      return this.mem === null ? 0 : (this.mem.length + 15) >> 4;
    },
  },
  methods: {
    getMem() {
      if (this.start === null) return;
      // Copy: the emulator keeps changing its memory
      this.mem = emulator.getMem(this.start, Math.min(this.length, 0x10000 - this.start)).slice();
      this.memStart = this.start;
    },
    hex(num, len) {
      return num.toString(16).toUpperCase().padStart(len, '0');
    },
    hexBlk(offset, len) {
      let s = '';
      for (let i = 0; i < len; ++i) {
        const x = offset + i;
        s += x < this.mem.length ? this.hex(this.mem[x], 2) : '  ';
      }
      return s;
    },
    charBlk(offset, len) {
      let s = '';
      for (let i = 0; i < len; ++i) {
        const x = offset + i;
        if (x < this.mem.length) {
          const c = this.mem[x];
          s += c >= 0x20 && c < 0x7f ? String.fromCharCode(c) : '.';
        }
        else {
          s += ' ';
        }
      }
      return s;
    },
    makeRow(r) {
      const offset = r << 4;
      let s = this.hex(this.memStart + offset, 4) + ': ';
      for (let i = 0; i < 16; i += 2) {
        s += this.hexBlk(offset + i, 2) + ' ';
        if (i === 6) s += '  ';
      }
      return s + ' ' + this.charBlk(offset, 16);
    },
  },
};
</script>

<style>
.memory-view {
  overflow-y: scroll;
  height: 200px;
  width: 500px;
  font-family: monospace;
  font-size: 12px;
  text-align: left;
  color: black;
}
.memory-view .odd {
  background-color: #f0f0ff;
}
.memory-view pre {
  display: inline-block;
  overflow: hidden;
  padding-left: 5px;
  padding-right: 5px;
  vertical-align: bottom;
  width: 100%;
}
.memory-start {
  width: 120px;
  margin-left: 8px;
}
</style>
