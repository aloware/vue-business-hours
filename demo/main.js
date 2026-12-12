import { createApp } from 'vue';
import App from './App.vue';
import BusinessHours from '../src/entry.js';

createApp(App).use(BusinessHours).mount('#app');
