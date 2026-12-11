// Helpers for moving binary data between the emulator, the network and the user.

export function fetchBinary(url) {
  return fetch(url).then(response => {
    // A missing file can come back as a web page rather than an error
    if ((response.headers.get('content-type') || '').startsWith('text/html')) {
      throw new Error(`Failed to fetch ${url}: got a web page, not media`);
    }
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
  // Media names can hold characters that file names cannot, such as the / in CP/M
  link.download = filename.replace(/[\\/:*?"<>|]/g, '-');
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
