import axios from 'axios';
import { ElMessage } from 'element-plus';
import useUserStore from '@/store/modules/user';

// 创建axios实例
const service = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API, // 接口基础地址，开发时一般配代理
  timeout: 20000, // 请求超时时间10秒
});

service.interceptors.request.use((config) => {
  let userStore = useUserStore();
  if (userStore.token) {
    config.headers.token = userStore.token;
  }

  return config;
});

service.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (!error.response) {
      // 无响应：网络断开 / 后端没启动 / 连接超时 / 代理连不上目标
      return Promise.reject('服务器连接失败，请检查服务器');
    }
    const status = error.response.status;
    let message = '';
    switch (status) {
      case 401:
        message = 'TOKEN过期';
        break;
      case 403:
        message = '无权限访问';
        break;
      case 404:
        message = '访问路径错误';
        break;
      case 500:
        message = '服务器出现问题';
        break;
      default:
        message = '网络出现问题';
        break;
    }

    ElMessage({
      type: 'error',
      message,
    });

    return Promise.reject(error);
  },
);

export default service;
