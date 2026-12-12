import router from '@/router';
import pinia from '@/store/index';
import useUserStore from './store/modules/user';
import setting from './setting';
import type { RouteLocationNormalized } from 'vue-router';

let userStore = useUserStore(pinia);

router.beforeEach(async (to: RouteLocationNormalized) => {
  let token = userStore.token;

  if (token) {
    if (to.path == '/login') {
      return '/';
    } else {
      if (userStore.username) {
        return;
      } else {
        try {
          await userStore.userInfo();
          return; // 获取用户信息成功，放行
        } catch (err) {
          // token失效，清空，跳登录
          await userStore.userLogout();
          return { path: '/login', query: { redirect: to.path } };
        }
      }
    }
  } else {
    if (to.path == '/login') {
      return;
    } else {
      return { path: '/login', query: { redirect: to.path } };
    }
  }
});

router.afterEach((to) => {
  document.title = `${setting.title} - ${to.meta.title}`;
});
