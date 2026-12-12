<template>
  <div class="layout_container">
    <div class="layout_slider" :class="{ fold: layoutStore.fold }">
      <Logo></Logo>
      <el-scrollbar class="scrollerBar">
        <el-menu
          :collapse="layoutStore.fold"
          background-color="#001529"
          text-color="white"
          :default-active="$route.path"
        >
          <Menu :menuList="useStore.menuRoutes"></Menu>
        </el-menu>
      </el-scrollbar>
    </div>
    <div class="layout_tabber" :class="{ tabber_fold: layoutStore.fold }">
      <Tabbar></Tabbar>
    </div>
    <div class="layout_main" :class="{ main_fold: layoutStore.fold }">
      <Main></Main>
    </div>
  </div>
</template>

<script setup lang="ts">
import Logo from './logo/index.vue';
import useUserStore from '@/store/modules/user.ts';
import Menu from './menu/index.vue';
import Main from './main/index.vue';
import { useRoute } from 'vue-router';
import Tabbar from './tabbar/index.vue';
import useLayoutSettingStore from '@/store/modules/setting';

let layoutStore = useLayoutSettingStore();

let $route = useRoute();
let useStore = useUserStore();
</script>

<style scoped lang="scss">
.layout_container {
  width: 100%;
  height: 100vh;
  .layout_slider {
    width: 260px;
    height: 100vh;
    background: #001529;
    transition: all 0.5s;
    .scrollerBar {
      width: 100%;
      height: calc(100vh - 50px);
      color: white;
      .el-menu {
        border-right: none;
      }
    }
    &.fold {
      width: 50px;
    }
  }
  .layout_tabber {
    width: calc(100% - 260px);
    height: 50px;
    position: fixed;
    top: 0px;
    left: 260px;
    transition: all 0.5s;
    &.tabber_fold {
      width: calc(100vw - 50px);
      left: 50px;
    }
  }
  .layout_main {
    width: calc(100% - 260px);
    height: calc(100vh - 50px);
    background: rgb(253, 253, 253);
    position: absolute;
    left: 260px;
    top: 50px;
    padding: 12px;
    overflow: auto;
    transition: all 0.5s;
    &.main_fold {
      width: calc(100vw - 50px);
      left: 50px;
    }
  }
}
</style>
