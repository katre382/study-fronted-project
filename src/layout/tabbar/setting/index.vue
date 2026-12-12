<template>
  <el-button circle :icon="Refresh" @click="refresh"></el-button>
  <el-button circle :icon="FullScreen" @click="fullScreen"></el-button>
  <el-button circle :icon="Setting"></el-button>
  <img
    :src="userStore.avatar"
    style="width: 24px; height: 24px; margin: 0px 10px; border-radius: 50%"
  />
  <el-dropdown placement="bottom">
    <span>
      {{ userStore.username }}
      <el-icon style="margin-left: 10px">
        <ArrowDownBold></ArrowDownBold>
      </el-icon>
    </span>

    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script setup lang="ts">
import { Refresh, FullScreen, Setting } from '@element-plus/icons-vue';
import useLayoutSettingStore from '@/store/modules/setting';
import useUserStore from '@/store/modules/user';
import { useRouter, useRoute } from 'vue-router';
import { nextTick } from 'vue';

let userStore = useUserStore();
let layoutStore = useLayoutSettingStore();
let $router = useRouter();
let $route = useRoute();

const refresh = () => {
  layoutStore.refsh = !layoutStore.refsh;
};

const fullScreen = () => {
  let full = document.fullscreenElement;

  if (!full) {
    document.documentElement.requestFullscreen;
  } else {
    document.exitFullscreen;
  }
};

const logout = async () => {
  await userStore.userLogout();
  nextTick(() => {
    $router.push({ path: '/login', query: { redirect: $route.path } });
  });
};
</script>

<style scoped></style>
