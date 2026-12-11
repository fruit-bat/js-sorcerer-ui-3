<!-- (c) Liaquay Ltd 2017 -->
<template>
  <div
    class="dropzone"
    :class="{ dragOver: isDragOver, drag: isDrag }"
    @dragenter="onDragEnter"
    @dragover="onDragOver"
    @dragleave="onDragLeave"
    @drop="onDrop"
  >
    <div
      v-if="isDragOver || isDrag"
      class="dropzone-overlay"
    />
    <slot>
      <div class="dropzone-default">
        Drop Zone
      </div>
    </slot>
  </div>
</template>

<script>
import { draggedKind, droppedMedia } from '@/assets/media';

// How long after the last dragover anywhere on the page a drag counts as over
const DRAG_GONE_MS = 300;

export default {
  props: {
    disabled: {
      default: false,
      type: Boolean,
    },
    // The media this zone takes from the shelf: 'tape', 'disk' or 'rom'
    kind: {
      required: true,
      type: String,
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
    // Elements inside the zone fire their own enter and leave events: count them
    this.depth = 0;
    document.addEventListener('dragover', this.documentDragOver);
    document.addEventListener('drop', this.documentDragEnd);
    document.addEventListener('dragend', this.documentDragEnd);
  },
  beforeUnmount() {
    document.removeEventListener('dragover', this.documentDragOver);
    document.removeEventListener('drop', this.documentDragEnd);
    document.removeEventListener('dragend', this.documentDragEnd);
    clearTimeout(this.dragTimeout);
  },
  methods: {
    /** Whether a drop of what is being dragged would be taken. */
    accepts(dataTransfer) {
      if (this.disabled || !dataTransfer) return false;
      const kind = draggedKind(dataTransfer);
      if (kind !== null) return kind === this.kind;
      const types = [...dataTransfer.types];
      return types.includes('Files') || types.includes('text/uri-list');
    },
    onDragEnter(e) {
      if (!this.accepts(e.dataTransfer)) return;
      e.preventDefault();
      this.depth++;
      this.isDragOver = true;
    },
    onDragOver(e) {
      if (!this.accepts(e.dataTransfer)) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
      this.isDragOver = true;
    },
    onDragLeave(e) {
      if (!this.accepts(e.dataTransfer)) return;
      this.depth = Math.max(0, this.depth - 1);
      if (this.depth === 0) this.isDragOver = false;
    },
    onDrop(e) {
      const accepted = this.accepts(e.dataTransfer);
      this.documentDragEnd();
      if (!accepted) return;
      e.preventDefault();
      e.stopPropagation();
      const dt = e.dataTransfer;
      // Media from the shelf first: the browser may also attach the picture being dragged
      const media = droppedMedia(dt, this.kind);
      if (media) {
        this.$emit('url-for-upload', media.url, media.label);
      }
      else if (dt.files.length > 0) {
        // One device takes one file
        this.$emit('file-for-upload', dt.files[0]);
      }
      else {
        const url = dt.getData('text/uri-list').split('\n').find(l => l && !l.startsWith('#'));
        if (url) this.$emit('url-for-upload', url.trim());
      }
    },
    documentDragOver(e) {
      // dragover keeps firing while anything is dragged, so this lasts as long as the drag
      this.isDrag = this.accepts(e.dataTransfer);
      clearTimeout(this.dragTimeout);
      this.dragTimeout = setTimeout(this.documentDragEnd, DRAG_GONE_MS);
    },
    documentDragEnd() {
      clearTimeout(this.dragTimeout);
      this.depth = 0;
      this.isDrag = false;
      this.isDragOver = false;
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
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.2;
  background-color: blue;
}
</style>
