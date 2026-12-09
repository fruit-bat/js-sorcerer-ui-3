// Helpers for moving binary data between the emulator, the network and the user.

export function fetchBinary(url) {
  return fetch(url).then(response => {
    if (!response.ok) {
      throw new Error(`Failed to fetch ${url}: HTTP ${response.status} ${response.statusText}`);
    }
    return response.arrayBuffer();
  }).then(buffer => new Uint8Array(buffer));
}

export function readFile(file) {
  return file.arrayBuffer().then(buffer => new Uint8Array(buffer));
}

export function download(data, filename) {
  const blob = new Blob([data], { type: 'application/octet-stream' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** The file name (without extension) from a URL or path. */
export function baseName(url) {
  const last = decodeURIComponent(url.substring(url.lastIndexOf('/') + 1));
  return last.replace(/\.[^/.]+$/, '');
}
