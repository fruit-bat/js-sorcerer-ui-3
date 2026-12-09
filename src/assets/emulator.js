import { ExidyFileBinaryAjax, ExidySorcerer, ExidyBrowserKeyboard, ExidyWebAudio } from 'js-sorcerer';

// ROMs and media are fetched relative to the page (served from public/)
const exidyFile = new ExidyFileBinaryAjax();
const exidySorcerer = new ExidySorcerer(exidyFile);
const exidyBrowserKeyboard = new ExidyBrowserKeyboard(exidySorcerer.keyboard);
let webAudio = null;

export default {

  getKeyboard() {
    return exidySorcerer.keyboard;
  },

  getBrowserKeyboard() {
    return exidyBrowserKeyboard;
  },

  getCanvas() {
    return exidySorcerer.screenCanvas;
  },

  run() {
    exidySorcerer.run();
  },

  stop() {
    exidySorcerer.stop();
  },

  reset() {
    exidySorcerer.reset();
  },

  getDiskSystem() {
    return exidySorcerer.obtainDiskSystem();
  },

  getTapeSystem() {
    return exidySorcerer.obtainTapeSystem();
  },

  attachPrinter(printer) {
    exidySorcerer.centronics = printer;
  },

  insertRom(rom) {
    exidySorcerer.loadRomFromArray(rom);
  },

  ejectRom() {
    exidySorcerer.ejectRom();
  },

  saveSnapshot() {
    return exidySorcerer.saveSnpToArray();
  },

  loadSnapshot(data) {
    return exidySorcerer.whenReady().then(() => exidySorcerer.loadSnpFromArray(data));
  },

  govern(govern) {
    exidySorcerer.govern = govern;
  },

  setSpeed(speed) {
    exidySorcerer.speed = speed;
  },

  /** Sound must be enabled from a user gesture (e.g. a click). */
  setSound(on) {
    if (on) {
      if (!webAudio) webAudio = new ExidyWebAudio();
      exidySorcerer.audioOutput = webAudio;
      return webAudio.resume();
    }
    exidySorcerer.audioOutput = null;
    return Promise.resolve();
  },

  getMem(start, length) {
    return exidySorcerer.getMem(start, length);
  },

  getMemRegions() {
    return exidySorcerer.getMemRegions();
  }
};
