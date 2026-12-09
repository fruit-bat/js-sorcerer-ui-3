<template>
  <equipment>
    <div class="pa-1">
      <div
        ref="paper"
        class="pa-1 printer-paper"
      />
    </div>
    <template #options>
      <toggle
        v-model="autoScroll"
        label="Auto scroll"
      />
    </template>
    <template #actions>
      <v-btn
        icon="mdi-download"
        variant="text"
        size="small"
        title="Save printout as text"
        @click="saveText"
      />
      <v-btn
        icon="mdi-eject"
        variant="text"
        size="small"
        title="Tear off paper"
        @click="clear"
      />
    </template>
  </equipment>
</template>

<script>
import emulator from '@/assets/emulator';
import { download } from '@/assets/files';
import { ExidyElementPrinter } from 'js-sorcerer';
import Equipment from './Equipment.vue';
import Toggle from './Toggle.vue';

export default {
  components: {
    Equipment,
    Toggle,
  },
  data: () => ({
    autoScroll: true,
  }),
  watch: {
    autoScroll() {
      this.printer.setAutoScroll(this.autoScroll);
    },
  },
  mounted() {
    // Not reactive data: the printer is owned by the emulator
    this.printer = new ExidyElementPrinter(this.$refs.paper);
    emulator.attachPrinter(this.printer);
  },
  beforeUnmount() {
    emulator.attachPrinter(null);
  },
  methods: {
    saveText() {
      download(this.printer.getText(), 'printout.txt');
    },
    clear() {
      this.printer.clear();
    },
  },
};
</script>

<style>
.printer-paper {
  overflow-y: scroll;
  height: 200px;
  width: 850px;
  font-family: monospace;
  font-size: 10px;
  text-align: left;
  color: black;
}
.printer-paper .row {
  height: 11px;
  background-color: #fffffb;
}
.printer-paper .hole {
  display: inline-block;
  width: 6px;
  height: 6px;
  background: #eee;
  border-radius: 3px;
  margin-bottom: 2px;
  margin-left: 2px;
}
.printer-paper pre {
  display: inline-block;
  line-height: 11px;
  height: 11px;
  width: 800px;
  overflow: hidden;
  padding-left: 5px;
  padding-right: 5px;
  vertical-align: bottom;
}
.printer-paper .odd {
  background-color: #f0fff0;
}
</style>
