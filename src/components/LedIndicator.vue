<template>
  <span
    class="led"
    :style="{
      backgroundColor: on ? colors[color][0] : colors[color][1],
      boxShadow: on ? `0 0 6px ${colors[color][0]}` : 'none',
    }"
  />
</template>

<script>
const COLORS = {
  green: ['#69f0ae', '#1b3d27'],
  red: ['#ff5252', '#4a1414'],
};

export default {
  props: {
    on: {
      default: false,
      type: Boolean,
    },
    color: {
      default: 'green',
      type: String,
      validator: (c) => c in COLORS,
    },
  },
  data: () => ({
    colors: COLORS,
  }),
};
</script>

<style>
.led {
  display: inline-block;
  width: 10px;
  height: 10px;
  margin: 0 3px;
  border-radius: 50%;
  vertical-align: middle;
}
</style>
