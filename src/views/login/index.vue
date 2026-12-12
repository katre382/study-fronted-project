<template>
  <div class="login_container">
    <el-row>
      <el-col :span="12" :xs="0"></el-col>
      <el-col :span="12" :xs="24">
        <el-form
          class="login_form"
          :model="loginForm"
          :rules="rules"
          ref="formRef"
        >
          <h1>Hello</h1>
          <h2>欢迎来到叶祈甄选! 陈泽颖是笨蛋</h2>
          <el-form-item prop="username">
            <el-input :prefix-icon="User" v-model="loginForm.username"
              >账号</el-input
            >
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              type="password"
              :prefix-icon="Lock"
              show-password
              v-model="loginForm.password"
              >密码</el-input
            >
          </el-form-item>
          <el-form-item>
            <el-button
              :loading="loading"
              type="primary"
              style="width: 100%"
              @click="login"
              >登录</el-button
            >
          </el-form-item>
        </el-form>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { User, Lock } from '@element-plus/icons-vue';
import { reactive, ref } from 'vue';
import useUserStore from '@/store/modules/user';
import { useRouter, useRoute } from 'vue-router';
import { ElNotification } from 'element-plus';
import { getTime } from '@/utils/time';

let formRef = ref();

//用户仓库
let useStore = useUserStore();
let loading = ref(false);
//获取路由
let $router = useRouter();
let $route = useRoute();

let loginForm = reactive({ username: '', password: '' });

const rules = {
  username: [
    {
      required: true,
      min: 5,
      max: 10,
      message: '账号长度至少为5',
      trigger: blur,
    },
  ],
  password: [
    {
      required: true,
      min: 5,
      max: 10,
      message: '密码长度至少为5',
      trigger: blur,
    },
  ],
};

const login = async () => {
  await formRef.value.validate();

  loading.value = true;
  try {
    await useStore.userLogin(loginForm);

    const direct: any = $route.query.redirect;

    $router.push({ path: direct || '/' });
    ElNotification.success({
      title: `Hi, ${getTime()}好`,
      message: '欢迎回来',
    });
  } catch (error) {
    ElNotification.error({
      message: (error as Error).message,
    });
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped lang="scss">
.login_container {
  width: 100%;
  height: 100vh;
  background: url('@/assets/image/login.jpg') no-repeat;
  background-size: cover;
  h1 {
    margin: 20px, 0px;
  }
  h2 {
    margin-bottom: 20px;
  }
  .login_form {
    width: 80%;
    top: 30vh;
    position: relative;
    background: rgba(255, 255, 255, 0.28); // 白色，0.28透明度，可自行调0.2~0.4
    backdrop-filter: blur(10px); // 模糊大小，数字越大越糊，8~15之间合适
    -webkit-backdrop-filter: blur(10px); // 兼容webkit浏览器

    border-radius: 14px; // 圆角，好看一点
    border: 1px solid rgba(255, 255, 255, 0.35); // 淡淡的白边框，增强玻璃质感
    padding: 40px 32px;
    box-shadow:
      0 8px 32px rgba(0, 0, 0, 0.22),
      0 4px 12px rgba(0, 0, 0, 0.15);
  }
}
</style>
