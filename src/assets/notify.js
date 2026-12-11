// One place for short messages to the user, shown by the snackbar in App.vue.

import { reactive } from 'vue';

export const notice = reactive({ show: false, text: '' });

export function notify(text) {
  notice.text = text;
  notice.show = true;
}
