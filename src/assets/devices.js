// Lets the media shelf insert a tape, disk or ROM pack into the first free
// device of the right kind, as an alternative to drag and drop.

const devices = [];

/**
 * Register a device: { kind: 'tape' | 'disk' | 'rom', order, isFree(), loadUrl(url) }.
 * Returns a function that unregisters it.
 */
export function registerDevice(device) {
  devices.push(device);
  return () => {
    const i = devices.indexOf(device);
    if (i >= 0) devices.splice(i, 1);
  };
}

/** Load the media at url into the first free device of the kind. Returns false if none is free. */
export function insertMedia(kind, url) {
  const device = devices
    .filter(d => d.kind === kind)
    .sort((a, b) => a.order - b.order)
    .find(d => d.isFree());
  if (!device) return false;
  device.loadUrl(url);
  return true;
}
