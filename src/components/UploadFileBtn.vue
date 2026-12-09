<template>
  <div class="addfile">
    <input
      ref="input"
      type="file"
      :accept="accept"
      @change="onFileChange"
    >
    <v-btn
      icon="mdi-upload"
      variant="text"
      size="small"
      :title="label"
      :disabled="disabled"
      @click="onClick"
    />
  </div>
</template>

<script>
export default {
  props: {
    disabled: {
      default: false,
      type: Boolean,
    },
    label: {
      default: 'Load from file',
      type: String,
    },
    accept: {
      default: undefined,
      type: String,
    },
  },
  emits: ['input'],
  methods: {
    onFileChange(e) {
      if (!this.disabled) {
        for (const file of e.target.files) {
          this.$emit('input', file);
        }
      }
      // Allow the same file to be chosen again
      e.target.value = '';
    },
    onClick() {
      if (!this.disabled) {
        this.$refs.input.click();
      }
    },
  },
};
</script>

<style scoped>
.addfile input {
  display: none;
}
</style>
