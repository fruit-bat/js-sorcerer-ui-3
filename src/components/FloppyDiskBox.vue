<template>
  <div class="d-flex flex-wrap">
    <a
      v-for="disk in disks"
      :key="disk.file"
      :href="`disks/${disk.file}`"
      class="media-link"
      :title="`Drag '${disk.label}' onto a disk drive`"
      @click.prevent
    >
      <floppy-disk
        class="pa-1"
        :label="disk.label"
      />
    </a>
  </div>
</template>

<script>
import FloppyDisk from './FloppyDisk.vue';

export default {
  components: {
    FloppyDisk,
  },
  data: () => ({
    disks: [
      { file: 'bootable.dsk', label: 'CP/M boot' },
      { file: 'utils.dsk', label: 'CP/M utils' },
      { file: 'programs.dsk', label: 'programs' },
    ],
  }),
};
</script>
