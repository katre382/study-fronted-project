import SvgIcon from '@/components/SvgIcon/index.vue';
import type { App } from 'vue';
import * as ElementPlusIconsVue from '@element-plus/icons-vue';
import Category from '@/components/category/index.vue';

const globalComponent: any = { SvgIcon, Category };

export default {
  install(app: App) {
    Object.keys(globalComponent).forEach((key) => {
      app.component(key, globalComponent[key]);
    });

    for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
      app.component(key, component);
    }
  },
};
