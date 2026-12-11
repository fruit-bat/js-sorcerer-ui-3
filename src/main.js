import { createApp } from 'vue';
import App from './App.vue';
import vuetify from './plugins/vuetify';
import 'roboto-fontface/css/roboto/roboto-fontface.css';

// A file or link dropped where nothing takes it would otherwise replace the page
for (const type of ['dragover', 'drop']) {
  window.addEventListener(type, e => {
    if (!e.defaultPrevented) {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'none';
    }
  });
}

createApp(App)
  .use(vuetify)
  .mount('#app');
