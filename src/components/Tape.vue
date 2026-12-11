<template>
  <div
    class="media-item"
    :style="{ opacity: disabled ? 0.15 : 1.0 }"
  >
    <div
      v-if="label"
      class="tape-label"
    >
      {{ label }}
    </div>
    <img
      src="@/assets/tape.svg"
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
.media-item {
  cursor: pointer;
  position: relative;
}
.tape-label {
  color: black;
  position: absolute;
  top: 13px;
  font-size: 11px;
  left: 15px;
  width: 109px;
  height: 15px;
  line-height: 15px;
  background-color: #cca;
  padding: 0 5px;
  border-radius: 3px;
}
</style>
