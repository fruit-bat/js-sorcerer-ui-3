<template>
  <v-btn
    icon
    variant="text"
    size="small"
    :title="label"
    @click="$emit('update:modelValue', !modelValue)"
  >
    <v-icon :style="{ opacity: modelValue ? 1.0 : 0.25 }">
      {{ modelValue ? 'mdi-toggle-switch' : 'mdi-toggle-switch-off-outline' }}
    </v-icon>
  </v-btn>
</template>

<script>
export default {
  props: {
    modelValue: {
      default: false,
      type: Boolean,
    },
    label: {
      default: '',
      type: String,
    },
  },
  emits: ['update:modelValue'],
};
</script>
