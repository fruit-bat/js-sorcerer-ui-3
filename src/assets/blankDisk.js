import { BYTES_PER_SECTOR, NUMBER_OF_TRACKS, SECTORS_PER_TRACK, DISK_SIZE_BYTES } from 'js-sorcerer';

// Each sector on the disk is:
//   0       0xFF sync byte
//   1, 2    track and sector numbers
//   3-12    zeros
//   13-268  256 bytes of data
//   269     checksum: add with carry of bytes 1 to 268
// CP/M reports a bad sector if the header or checksum is wrong, so a blank disk
// has to be formatted like this, with the data bytes set to 0xE5 (an empty directory).
const DATA_START = 13;
const CHECKSUM = BYTES_PER_SECTOR - 1;

function checksum(sector) {
  let sum = 0;
  let carry = 0;
  for (let i = 1; i < CHECKSUM; i++) {
    sum += sector[i] + carry;
    carry = sum >> 8;
    sum &= 0xff;
  }
  return sum;
}

/** A formatted, empty disk image (the same as blank.dsk). */
export function blankDisk() {
  const disk = new Uint8Array(DISK_SIZE_BYTES);
  for (let track = 0; track < NUMBER_OF_TRACKS; track++) {
    for (let s = 0; s < SECTORS_PER_TRACK; s++) {
      const start = (track * SECTORS_PER_TRACK + s) * BYTES_PER_SECTOR;
      const sector = disk.subarray(start, start + BYTES_PER_SECTOR);
      sector[0] = 0xff;
      sector[1] = track;
      sector[2] = s;
      sector.fill(0xe5, DATA_START, CHECKSUM);
      sector[CHECKSUM] = checksum(sector);
    }
  }
  return disk;
}
