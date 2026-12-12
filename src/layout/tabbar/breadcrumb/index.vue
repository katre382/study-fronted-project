<template>
  <el-icon style="margin-right: 10px" @click="changeFold">
    <component :is="layoutSettingStore.fold ? 'Fold' : 'Expand'"></component>
  </el-icon>
  <el-breadcrumb :separator-icon="ArrowRightBold">
    <el-breadcrumb-item
      v-for="(item, index) in $route.matched"
      :key="index"
      v-show="item.meta.title"
      :to="item.path"
    >
      <el-icon style="vertical-align: top">
        <component :is="item.meta.icon"></component>
      </el-icon>
      <span style="margin: 0px 5px">{{ item.meta.title }}</span>
    </el-breadcrumb-item>
  </el-breadcrumb>
</template>

<script setup lang="ts">
import { ArrowRightBold } from '@element-plus/icons-vue';
import useLayoutSettingStore from '@/store/modules/setting';
import { useRoute } from 'vue-router';

let $route = useRoute();

let layoutSettingStore = useLayoutSettingStore();

const changeFold = () => {
  layoutSettingStore.fold = !layoutSettingStore.fold;
};
</script>

<style scoped></style>
