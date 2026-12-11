// Dragging media from the shelf onto a deck, drive or ROM slot.
//
// A drag carries its media in a type of its own, so a drop zone can tell a tape from
// a disk before the drop, and never mistakes the picture being dragged for the media.

const PREFIX = 'application/x-exidy-';

/** The drag data type for a kind of media: 'tape', 'disk' or 'rom'. */
export function mediaType(kind) {
  return PREFIX + kind;
}

/** Start dragging the media at url (relative to the page). */
export function startMediaDrag(event, kind, url, label) {
  const href = new URL(url, document.baseURI).href;
  event.dataTransfer.setData(mediaType(kind), JSON.stringify({ url: href, label }));
  event.dataTransfer.setData('text/uri-list', href);
  event.dataTransfer.effectAllowed = 'copy';
}

/** The kind of shelf media being dragged, or null if the drag is something else. */
export function draggedKind(dataTransfer) {
  const type = [...dataTransfer.types].find(t => t.startsWith(PREFIX));
  return type ? type.substring(PREFIX.length) : null;
}

/** The { url, label } of the shelf media dropped, or null. */
export function droppedMedia(dataTransfer, kind) {
  const json = dataTransfer.getData(mediaType(kind));
  return json ? JSON.parse(json) : null;
}
