
<template>
  <equipment>
    <div
      class="keyboard-focus"
      tabindex="0"
      @keyup="keyupHandler"
      @keydown="keydownHandler"
      @blur="blurHandler"
    >
    <div class="d-flex pa-2" style="background-color:#d0cfba">
      <div class="d-flex flex-column">
        <div class="d-flex" style="margin-left:16px">
          <div class="d-flex exidy-key-row">
            <Key key-id="ESC" @pressed="keypress" :keystate="keystate">
              <template #content>
                <div style="font-size:9px;line-height:10px;padding-top:6px;">
                  ESC
                </div>
                <div style="font-size:9px;line-height:10px;">
                  (DEL)
                </div>
              </template>
            </Key>
            <Key key-id="1" top="!" bottom="1" @pressed="keypress" :keystate="keystate" />
            <Key key-id="2" top="&quot;" bottom="2" @pressed="keypress" :keystate="keystate" />
            <Key key-id="3" top="#" bottom="3" @pressed="keypress" :keystate="keystate" />
            <Key key-id="4" top="$" bottom="4" @pressed="keypress" :keystate="keystate" />
            <Key key-id="5" top="%" bottom="5" @pressed="keypress" :keystate="keystate" />
            <Key key-id="6" top="&" bottom="6" @pressed="keypress" :keystate="keystate" />
            <Key key-id="7" top="'" bottom="7" @pressed="keypress" :keystate="keystate" />
            <Key key-id="8" top="(" bottom="8" @pressed="keypress" :keystate="keystate" />
            <Key key-id="9" top=")" bottom="9" @pressed="keypress" :keystate="keystate" />
            <Key key-id="0" top="" bottom="0" @pressed="keypress" :keystate="keystate" />
            <Key key-id=":" top="*" bottom=":" @pressed="keypress" :keystate="keystate" />
            <Key key-id="-" top="=" bottom="-" @pressed="keypress" :keystate="keystate" />
            <Key key-id="^" top="~" bottom="^" @pressed="keypress" :keystate="keystate" />
            <Key key-id="RESET1" title="Press both RESET keys together to reset" dark @pressed="resetKey">
              <template #content>
                <div style="padding-top:10px;font-size:9px;line-height:11px;">
                  RESET
                </div>
              </template>
            </Key>
            <Key key-id="RESET2" title="Press both RESET keys together to reset" dark @pressed="resetKey">
              <template #content>
                <div style="padding-top:10px;font-size:9px;line-height:11px;">
                  RESET
                </div>
              </template>
            </Key>
          </div>
        </div>
        <div class="d-flex" style="margin-left:16px;">
          <div class="d-flex exidy-key-row">
            <Key key-id="Tab" @pressed="keypress" :keystate="keystate" :width="1.5">
              <template #content>
                <div style="padding-top:6px;font-size:11px;">
                  TAB
                </div>
                <div style="font-size:9px;line-height:10px;">
                  SKIP
                </div>
              </template>
            </Key>
            <Key key-id="Q" top="" bottom="Q" @pressed="keypress" :keystate="keystate" />
            <Key key-id="W" top="" bottom="W" @pressed="keypress" :keystate="keystate" />
            <Key key-id="E" top="" bottom="E" @pressed="keypress" :keystate="keystate" />
            <Key key-id="R" top="" bottom="R" @pressed="keypress" :keystate="keystate" />
            <Key key-id="T" top="" bottom="T" @pressed="keypress" :keystate="keystate" />
            <Key key-id="Y" top="" bottom="Y" @pressed="keypress" :keystate="keystate" />
            <Key key-id="U" top="" bottom="U" @pressed="keypress" :keystate="keystate" />
            <Key key-id="I" top="" bottom="I" @pressed="keypress" :keystate="keystate" />
            <Key key-id="O" top="" bottom="O" @pressed="keypress" :keystate="keystate" />
            <Key key-id="P" top="" bottom="P" @pressed="keypress" :keystate="keystate" />
            <Key key-id="[" top="{" bottom="[" @pressed="keypress" :keystate="keystate" />
            <Key key-id="]" top="}" bottom="]" @pressed="keypress" :keystate="keystate" />
            <Key key-id="LINE FEED" @pressed="keypress" :keystate="keystate">
              <template #content>
                <div style="font-size:9px;line-height:10px;padding-top:6px;">
                  LINE
                </div>
                <div style="font-size:9px;line-height:10px;">
                  FEED
                </div>
              </template>
            </Key>
            <Key key-id="ENTER" @pressed="keypress" :keystate="keystate" :width="2">
              <template #content>
                <div style="padding-top:10px;font-size:11px;line-height:11px;">
                  RETURN
                </div>
              </template>
            </Key>
          </div>
        </div>
        <div class="d-flex">
          <div class="d-flex exidy-key-row">
            <Key key-id="GRAPHIC" @pressed="keypress" :keystate="keystate" :width="1.5" dark toggle>
              <template #content>
                <div style="padding-top:10px;font-size:9px;line-height:11px;">
                  GRAPHIC
                </div>
              </template>
            </Key>
            <Key key-id="SHIFT LOCK" @pressed="keypress" :keystate="keystate" toggle>
              <template #content>
                <div style="font-size:9px;line-height:10px;padding-top:6px;">
                  SHIFT
                </div>
                <div style="font-size:9px;line-height:10px;">
                  LOCK
                </div>
              </template>
            </Key>
            <Key key-id="A" top="" bottom="A" @pressed="keypress" :keystate="keystate" />
            <Key key-id="S" top="" bottom="S" @pressed="keypress" :keystate="keystate" />
            <Key key-id="D" top="" bottom="D" @pressed="keypress" :keystate="keystate" />
            <Key key-id="F" top="" bottom="F" @pressed="keypress" :keystate="keystate" />
            <Key key-id="G" top="" bottom="G" @pressed="keypress" :keystate="keystate" />
            <Key key-id="H" top="" bottom="H" @pressed="keypress" :keystate="keystate" />
            <Key key-id="J" top="" bottom="J" @pressed="keypress" :keystate="keystate" />
            <Key key-id="K" top="" bottom="K" @pressed="keypress" :keystate="keystate" />
            <Key key-id="L" top="" bottom="L" @pressed="keypress" :keystate="keystate" />
            <Key key-id=";" top="+" bottom=";" @pressed="keypress" :keystate="keystate" />
            <Key key-id="@" top="`" bottom="@" @pressed="keypress" :keystate="keystate" />
            <Key key-id="Backslash" top="|" bottom="\" @pressed="keypress" :keystate="keystate" />
            <Key key-id="Unknown1" @pressed="keypress" :keystate="keystate">
              <template #content>
                <div style="font-size:9px;line-height:10px;padding-top:6px;">
                  RUB
                </div>
                <div style="font-size:9px;line-height:10px;">
                  _
                </div>
              </template>
            </Key>
            <Key key-id="Unknown2" @pressed="keypress" :keystate="keystate" dark>
              <template #content>
                <div style="padding-top:10px;font-size:9px;line-height:11px;">
                  CLEAR
                </div>
              </template>
            </Key>
          </div>
        </div>
        <div class="d-flex" style="margin-left:16px">
          <div class="d-flex exidy-key-row">
            <Key key-id="CTRL" @pressed="keypress" :keystate="keystate" toggle>
              <template #content>
                <div style="padding-top:10px;font-size:11px;line-height:11px;">
                  CTRL
                </div>
              </template>
            </Key>
            <Key key-id="SHIFT" @pressed="keypress" :keystate="keystate" :width="1.5" toggle>
              <template #content>
                <div style="padding-top:10px;font-size:11px;line-height:11px;">
                  SHIFT
                </div>
              </template>
            </Key>
            <Key key-id="Z" top="" bottom="Z" @pressed="keypress" :keystate="keystate" />
            <Key key-id="X" top="" bottom="X" @pressed="keypress" :keystate="keystate" />
            <Key key-id="C" top="" bottom="C" @pressed="keypress" :keystate="keystate" />
            <Key key-id="V" top="" bottom="V" @pressed="keypress" :keystate="keystate" />
            <Key key-id="B" top="" bottom="B" @pressed="keypress" :keystate="keystate" />
            <Key key-id="N" top="" bottom="N" @pressed="keypress" :keystate="keystate" />
            <Key key-id="M" top="" bottom="M" @pressed="keypress" :keystate="keystate" />
            <Key key-id="," top="<" bottom="," @pressed="keypress" :keystate="keystate" />
            <Key key-id="." top=">" bottom="." @pressed="keypress" :keystate="keystate" />
            <Key key-id="/" top="?" bottom="/" @pressed="keypress" :keystate="keystate" />
            <Key key-id="SHIFT" @pressed="keypress" :keystate="keystate" :width="1.5" toggle>
              <template #content>
                <div style="padding-top:10px;font-size:11px;line-height:11px;">
                  SHIFT
                </div>
              </template>
            </Key>
            <Key key-id="Repeat" @pressed="keypress" :keystate="keystate">
              <template #content>
                <div style="padding-top:10px;font-size:8px;line-height:11px;">
                  REPEAT
                </div>
              </template>
            </Key>
            <Key key-id="RUN STOP" @pressed="keypress" :keystate="keystate" dark>
              <template #content>
                <div style="font-size:9px;line-height:10px;padding-top:6px;">
                  RUN
                </div>
                <div style="font-size:9px;line-height:10px;">
                  STOP
                </div>
              </template>
            </Key>
          </div>
        </div>
        <div class="d-flex" style="margin-left:126px">
          <div class="d-flex exidy-key-row">
            <Key key-id="SPACE" top="" bottom="" @pressed="keypress" :keystate="keystate" :width="9" />
          </div>
        </div>
      </div>
      <div class="d-flex flex-column" style="margin-left:24px">
        <div class="d-flex exidy-key-row">
          <Key key-id="NUM_-" top="" bottom="-" @pressed="keypress" :keystate="keystate" />
          <Key key-id="NUM_7" top="" bottom="7" @pressed="keypress" :keystate="keystate" />
          <Key key-id="NUM_8" top="" bottom="8" @pressed="keypress" :keystate="keystate" />
          <Key key-id="NUM_9" top="" bottom="9" @pressed="keypress" :keystate="keystate" />
        </div>
        <div class="d-flex exidy-key-row">
          <Key key-id="NUM_/" top="" bottom="/" @pressed="keypress" :keystate="keystate" />
          <Key key-id="NUM_4" top="" bottom="4" @pressed="keypress" :keystate="keystate" />
          <Key key-id="NUM_5" top="" bottom="5" @pressed="keypress" :keystate="keystate" />
          <Key key-id="NUM_6" top="" bottom="6" @pressed="keypress" :keystate="keystate" />
        </div>
        <div class="d-flex exidy-key-row">
          <Key key-id="NUM_*" top="" bottom="*" @pressed="keypress" :keystate="keystate" />
          <Key key-id="NUM_1" top="" bottom="1" @pressed="keypress" :keystate="keystate" />
          <Key key-id="NUM_2" top="" bottom="2" @pressed="keypress" :keystate="keystate" />
          <Key key-id="NUM_3" top="" bottom="3" @pressed="keypress" :keystate="keystate" />
        </div>
        <div class="d-flex exidy-key-row">
          <Key key-id="NUM_+" top="" bottom="+" @pressed="keypress" :keystate="keystate" />
          <Key key-id="NUM_0" top="" bottom="0" @pressed="keypress" :keystate="keystate" />
          <Key key-id="NUM_." top="" bottom="." @pressed="keypress" :keystate="keystate" />
          <Key key-id="NUM_=" top="" bottom="=" @pressed="keypress" :keystate="keystate" />
        </div>
      </div>
    </div>
    </div>
  </equipment>
</template>

<script>
import emulator from '@/assets/emulator';
import Equipment from './Equipment.vue';
import Key from './Key.vue';

export default {
  components: {
    Equipment,
    Key,
  },
  data: () => ({
    keystate: {},
    resetKeys: {},
  }),
  mounted() {
    const keyboard = emulator.getKeyboard();
    keyboard.keyIds.forEach(keyId => {
      this.keystate[keyId] = keyboard.isKeyPressed(keyId);
    });
    keyboard.listener = (keyId, pressed) => {
      this.keystate[keyId] = pressed;
    };
  },
  beforeUnmount() {
    emulator.getKeyboard().listener = null;
  },
  methods: {
    keypress({ keyId, pressed }) {
      if (pressed) {
        emulator.getKeyboard().pressKey(keyId);
      }
      else {
        emulator.getKeyboard().releaseKey(keyId);
      }
    },
    resetKey({ keyId, pressed }) {
      // The Sorcerer resets when both RESET keys are down together
      this.resetKeys[keyId] = pressed;
      if (pressed && this.resetKeys.RESET1 && this.resetKeys.RESET2) {
        emulator.reset();
      }
    },
    keydownHandler(event) {
      if (emulator.getBrowserKeyboard().keyDown(event)) {
        event.stopPropagation();
        event.preventDefault();
      }
    },
    keyupHandler(event) {
      if (emulator.getBrowserKeyboard().keyUp(event)) {
        event.stopPropagation();
        event.preventDefault();
      }
    },
    blurHandler() {
      emulator.getBrowserKeyboard().releaseAll();
    },
  },
};
</script>

<style>
.exidy-key-row {
  border-radius: 10px;
  background-color: black;
  width: fit-content !important;
  flex: none !important;
}
.keyboard-focus:focus {
  outline: 2px solid #69f0ae;
}
</style>
