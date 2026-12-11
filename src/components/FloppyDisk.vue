<template>
  <div
    class="media-item"
    :style="{ opacity: disabled ? 0.15 : 1.0 }"
  >
    <div
      v-if="label"
      class="disk-label"
    >
      {{ label }}
    </div>
    <img
      src="@/assets/floppy-disk.svg"
      draggable="false"
      width="130"
      :alt="label"
      @click="$emit('click', $event)"
    >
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
      default: '',
      type: String,
    },
  },
  emits: ['click'],
};
</script>

<style>
.disk-label {
  color: black;
  position: absolute;
  top: 6px;
  font-size: 11px;
  left: 5px;
  width: 115px;
  height: 34px;
  background-color: #cca;
  padding: 0 5px;
  border-radius: 3px;
  text-align: left;
}
</style>
