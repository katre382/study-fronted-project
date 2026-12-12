import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import router from './router/index.ts';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
import zhCn from 'element-plus/es/locale/lang/zh-cn';
import globalComponent from './components';
import pinia from './store/index.ts';
//@ts-ignore
import 'virtual:svg-icons-register';
import './permission.ts';

const app = createApp(App);
app
  .use(router)
  .use(globalComponent)
  .use(pinia)
  .use(ElementPlus, { locale: zhCn })
  .mount('#app');
