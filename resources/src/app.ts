import { createApp } from 'vue';
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import "element-plus/theme-chalk/dark/css-vars.css";
import "nprogress/nprogress.css";
import router from './router';
import pinia from './store';
import App from './App.vue';

createApp(App).use(ElementPlus).use(router).use(pinia).mount('#app');