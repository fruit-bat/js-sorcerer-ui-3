<template>
  <div class="equipment-wrapper">
    <v-card
      class="pa-1 equipment"
      :color="color"
    >
      <v-card-text class="pa-0">
        <slot />
      </v-card-text>
      <v-card-actions class="pa-0 pr-1 equipment-actions">
        <slot name="options" />
        <v-spacer />
        <slot name="actions" />
      </v-card-actions>
    </v-card>
  </div>
</template>

<script>
export default {
  props: {
    color: {
      default: '#eee',
      type: String,
    },
  },
};
</script>

<style>
.equipment-wrapper {
  width: fit-content;
}
.equipment {
  border-radius: 10px;
  width: fit-content;
}
.equipment-actions {
  min-height: 40px;
  color: #333;
}
</style>
