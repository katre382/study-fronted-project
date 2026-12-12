import { defineStore } from 'pinia';
import type { UserState } from './type/type';
import { GET_TOKEN, SET_TOKEN, REMOVE_TOKEN } from '@/utils/token';
import { constantRoute } from '@/router/route';
import { reqLogin, reqUserInfo, reqLogoutOut } from '@/api/user/index';
import type {
  LoginForm,
  loginResponseData,
  userInfoResponseData,
} from '@/api/user/type';

let useUserStore = defineStore('User', {
  state: (): UserState => {
    return {
      token: GET_TOKEN(),
      menuRoutes: constantRoute,
      username: '',
      avatar: '',
    };
  },
  actions: {
    async userLogin(data: LoginForm) {
      const result: loginResponseData = await reqLogin(data);

      if (result.code === 200) {
        console.log(result);
        this.token = result.data;
        SET_TOKEN(result.data);
        return 'ok';
      } else {
        return Promise.reject(new Error(result.message));
      }
    },
    async userInfo() {
      const res: userInfoResponseData = await reqUserInfo();
      console.log(res);
      if (res.code === 200) {
        this.username = res.data.name;
        this.avatar = res.data.avatar;
        return 'ok';
      } else {
        return Promise.reject(new Error(res.message));
      }
    },
    async userLogout() {
      const res: any = await reqLogoutOut();
      if (res.code === 200) {
        this.token = '';
        this.username = '';
        this.avatar = '';
        REMOVE_TOKEN();
      } else {
        return Promise.reject(new Error(res.message));
      }
    },
  },
  getters: {},
});

export default useUserStore;
