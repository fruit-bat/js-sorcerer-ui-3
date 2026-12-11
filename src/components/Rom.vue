<template>
  <div
    class="media-item"
    :style="{ opacity: disabled ? 0.15 : 1.0 }"
  >
    <div
      v-if="label"
      class="rom-label"
    >
      {{ label }}
    </div>
    <img
      src="@/assets/rom-chip.svg"
      draggable="false"
      height="85"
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
.rom-label {
  color: black;
  position: absolute;
  top: 28px;
  font-size: 11px;
  left: 10px;
  width: 115px;
  background-color: #cca;
  padding: 0 5px;
  border-radius: 3px;
  line-height: 17px;
}
</style>
