<template>
  <div
    class="tape-deck-art"
    :class="{ playing }"
  >
    <img
      v-if="loaded"
      src="../assets/casette-deck-loaded.svg"
      width="160"
      height="100"
      draggable="false"
      :alt="`Tape deck with ${label}`"
    >
    <img
      v-else
      src="../assets/casette-deck-empty.svg"
      width="160"
      height="100"
      draggable="false"
      alt="Empty tape deck"
    >
    <!-- Spools drawn over the artwork's own, in its coordinates, so they can turn -->
    <svg
      class="tape-deck-spools"
      viewBox="0 0 218.75833 136.7375"
      width="160"
      height="100"
      aria-hidden="true"
    >
      <template v-if="loaded">
        <g
          v-for="x in [71.49, 149.38]"
          :key="x"
          :transform="`translate(${x} 73.79)`"
        >
          <circle
            r="13"
            fill="#161616"
          />
          <g class="tape-deck-spool">
            <!-- Dark hub inside a light ring, as on the shelf tapes -->
            <circle
              r="10.6"
              fill="#161616"
              stroke="#e6e6e6"
              stroke-width="2.6"
            />
            <rect
              v-for="a in [0, 60, 120, 180, 240, 300]"
              :key="a"
              x="-1"
              y="-9.6"
              width="2"
              height="3.6"
              fill="#e6e6e6"
              :transform="`rotate(${a})`"
            />
          </g>
        </g>
      </template>
      <template v-else>
        <g
          v-for="[x, y] in [[74.79, 72.93], [145.54, 72.19]]"
          :key="x"
          :transform="`translate(${x} ${y})`"
        >
          <g class="tape-deck-spool">
            <!-- Keeps the box the spool turns about centred -->
            <circle
              r="10.6"
              fill="none"
            />
            <circle
              r="2.4"
              fill="#a19ea1"
            />
            <rect
              v-for="a in [0, 120, 240]"
              :key="a"
              x="-1.2"
              y="-10.6"
              width="2.4"
              height="3.4"
              fill="#a19ea1"
              :transform="`rotate(${a})`"
            />
          </g>
        </g>
      </template>
    </svg>
    <div
      v-if="loaded"
      class="tape-deck-label"
      :title="label"
    >
      {{ label }}
    </div>
  </div>
</template>

<script>
export default {
  props: {
    loaded: {
      type: Boolean,
      default: false,
    },
    playing: {
      type: Boolean,
      default: false,
    },
    label: {
      type: String,
      default: '',
    },
  },
};
</script>

<style>
.tape-deck-art {
  position: relative;
  width: 160px;
  height: 100px;
  margin: 0 auto;
}
.tape-deck-art img {
  display: block;
}
.tape-deck-spools {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
/* Top left, clear of the direction arrow */
.tape-deck-label {
  position: absolute;
  top: 5px;
  left: 5px;
  max-width: 52px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  background-color: #cca;
  color: black;
  font-size: 11px;
  line-height: 15px;
  padding: 0 4px;
  border-radius: 2px;
}
.tape-deck-spool {
  transform-box: fill-box;
  transform-origin: center;
}
.tape-deck-art.playing .tape-deck-spool {
  animation: tape-deck-spin 1.4s linear infinite;
}
@keyframes tape-deck-spin {
  to {
    transform: rotate(360deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  .tape-deck-art.playing .tape-deck-spool {
    animation-duration: 6s;
  }
}
</style>
