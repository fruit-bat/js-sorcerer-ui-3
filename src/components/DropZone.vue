<!-- (c) Liaquay Ltd 2017 -->
<template>
  <div
    class="dropzone"
    :class="{ dragOver: isDragOver, drag: isDrag }"
  >
    <div
      v-if="isDragOver || isDrag"
      class="dropzone-overlay"
      @dragenter="onDragEnter"
      @dragleave="onDragLeave"
      @dragover="onDragOver"
      @drop="onDrop"
    />
    <slot>
      <div class="dropzone-default">
        Drop Zone
      </div>
    </slot>
  </div>
</template>

<script>
export default {
  props: {
    disabled: {
      default: false,
      type: Boolean,
    },
  },
  emits: ['file-for-upload', 'url-for-upload'],
  data() {
    return {
      isDragOver: false,
      isDrag: false,
    };
  },
  watch: {
    disabled() {
      this.isDragOver = false;
      this.isDrag = false;
    },
  },
  mounted() {
    document.addEventListener('dragenter', this.documentDragEnter, false);
    document.addEventListener('drop', this.documentDragExit, false);
  },
  beforeUnmount() {
    document.removeEventListener('dragenter', this.documentDragEnter);
    document.removeEventListener('drop', this.documentDragExit);
    clearTimeout(this.dragTimeout);
  },
  methods: {
    stopEvent(e) {
      e.stopPropagation();
      e.preventDefault();
    },
    onDragOver(e) {
      if (!this.disabled) this.stopEvent(e);
    },
    onDragEnter(e) {
      if (!this.disabled) {
        this.stopEvent(e);
        this.isDragOver = true;
      }
    },
    onDragLeave(e) {
      if (!this.disabled) {
        this.stopEvent(e);
        this.isDragOver = false;
      }
    },
    onDrop(e) {
      if (!this.disabled) {
        this.stopEvent(e);
        if (e.dataTransfer.files.length > 0) {
          for (const file of e.dataTransfer.files) {
            this.$emit('file-for-upload', file);
          }
        }
        else {
          const url = e.dataTransfer.getData('text/uri-list').split('\n')[0]
            || e.dataTransfer.getData('text/plain');
          if (url) this.$emit('url-for-upload', url.trim());
        }
      }
      this.isDragOver = false;
      this.isDrag = false;
    },
    documentDragEnter() {
      if (!this.disabled) {
        this.isDrag = true;
        clearTimeout(this.dragTimeout);
        this.dragTimeout = setTimeout(() => {
          this.isDrag = false;
        }, 1000);
      }
    },
    documentDragExit() {
      this.isDrag = false;
    },
  },
};
</script>

<style scoped>
.dropzone {
  padding: 7px;
  display: flex;
  justify-content: center;
  position: relative;
}
.dropzone .dropzone-default {
  border: 1px solid #ccc;
  text-align: center;
  padding: 5px;
}
.dropzone.drag {
  border-style: dotted;
  border-color: grey;
}
.dropzone.dragOver {
  border-style: dashed;
  border-color: grey;
}
.dropzone.drag, .dropzone.dragOver {
  padding: 3px;
  border-width: 4px;
}
.dropzone-overlay {
  z-index: 1;
  position: absolute;
  inset: 0;
  opacity: 0.2;
  background-color: blue;
}
</style>
