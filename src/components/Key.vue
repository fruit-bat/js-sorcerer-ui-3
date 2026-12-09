<template>
  <div
    class="exidy-key"
    :class="{ 'exidy-key--dark': dark, 'exidy-key--active': active }"
    @pointerdown.prevent="pressHandler(true, $event)"
    @pointerup="pressHandler(false, $event)"
    @pointerleave="pressHandler(false, $event)"
    @pointercancel="pressHandler(false, $event)"
  >
    <div :style="{ width: keyWidth + 'px', height: '32px' }">
      <slot name="content">
        <div class="exidy-key-legend">
          <slot name="top">
            {{ top }}
          </slot>
        </div>
        <div class="exidy-key-legend">
          <slot name="bottom">
            {{ bottom }}
          </slot>
        </div>
      </slot>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    width: {
      type: Number,
      default: 1.0,
    },
    keyId: {
      type: String,
      default: null,
    },
    top: {
      type: String,
      default: null,
    },
    bottom: {
      type: String,
      default: null,
    },
    keystate: {
      type: Object,
      default: () => ({}),
    },
    // Toggle keys (e.g. SHIFT LOCK) latch on and off with each press.
    // Any key can be latched by holding Ctrl while clicking it.
    toggle: {
      type: Boolean,
      default: false,
    },
    dark: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['pressed'],
  data: () => ({
    pressed: false,
  }),
  computed: {
    // Keys sit on a 34px grid with a 3px gap, so wide keys line up with the narrow ones
    keyWidth() {
      return 34 * this.width - 3;
    },
    active() {
      return this.pressed || this.keystate[this.keyId];
    },
  },
  watch: {
    pressed() {
      this.$emit('pressed', { keyId: this.keyId, pressed: this.pressed });
    },
  },
  methods: {
    pressHandler(down, event) {
      if (this.toggle || event.ctrlKey) {
        if (down && event.type === 'pointerdown') this.pressed = !this.pressed;
      }
      else {
        this.pressed = down;
      }
    },
  },
};
</script>

<style>
.exidy-key {
  color: #2b2618;
  font-weight: 500;
  background-color: #cdc294;
  border-radius: 10px;
  text-align: center;
  height: fit-content;
  margin: 0;
  padding: 0;
  border-width: 0;
  user-select: none;
  touch-action: none;
  font-size: 14px;
  line-height: 14px;
  cursor: pointer;
}
.exidy-key--dark {
  color: #f2efe4;
  background-color: #413a41;
}
.exidy-key--active {
  color: white;
  background-color: #2e7d32;
}
/* Two lines of legend, each in its own box, so the upper and lower characters never overlap */
.exidy-key-legend {
  box-sizing: content-box;
  height: 14px;
  padding: 0;
  font-size: 13px;
  line-height: 14px;
}
.exidy-key-legend:first-child {
  padding-top: 2px;
}
</style>
