# js-sorcerer-ui-3

Vue 3 and Vuetify UI for the [js-sorcerer](https://github.com/fruit-bat/js-sorcerer) Exidy Sorcerer emulator.

https://fruit-bat.github.io/js-sorcerer-ui-3/

## Development

Requires Node.js 20.19 or later.

```sh
npm install
npm run dev        # http://localhost:8080 with hot reload
npm run lint
npm run build      # writes the site to docs/ (published by GitHub Pages)
```

`js-sorcerer` is referenced as `file:../js-sorcerer`, so both repositories
must be checked out side by side. Run `npm run build` in js-sorcerer after
changing it.

## Using the emulator

- Click the screen (or the keyboard) to type. Caps Lock is SHIFT LOCK; the
  monitor only accepts upper-case commands.
- Drag a tape, disk or ROM pack from the shelf onto a deck, drive or the ROM
  slot, or use the upload buttons to load your own files. Press reset after
  inserting a ROM pack.
- To start CP/M, put a boot disk in drive A and type `GO BC00` at the monitor.
- Snapshots (`.snp`) can be loaded and saved from the screen's buttons, or
  dropped onto the screen.
- The speed button switches between 4, 8 and 16MHz; the toggle beside it
  removes the speed limit. The speaker button turns sound on.
- The two RESET keys on the virtual keyboard reset the machine when pressed
  together (Ctrl-click one to latch it).
