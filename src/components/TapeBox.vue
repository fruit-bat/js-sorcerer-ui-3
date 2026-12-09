<template>
  <div class="d-flex flex-wrap">
    <a
      v-for="tape in tapes"
      :key="tape.file"
      :href="`tapes/${tape.file}`"
      class="media-link"
      :title="`Drag '${tape.label}' onto a tape deck`"
      @click.prevent
    >
      <tape
        class="pa-1"
        :label="tape.label"
      />
    </a>
  </div>
</template>

<script>
import Tape from './Tape.vue';

export default {
  components: {
    Tape,
  },
  data: () => ({
    tapes: [
      { file: 'eliza.tape', label: 'eliza' },
      { file: 'kadath.tape', label: 'kadath' },
      { file: 'chomp.tape', label: 'chomp' },
      { file: 'galx.tape', label: 'galx' },
    ],
  }),
};
</script>
