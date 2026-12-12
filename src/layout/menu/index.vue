<template>
  <template v-for="(item, index) in menuList" :key="item.path">
    <template v-if="!item.children">
      <el-menu-item
        v-show="!item.meta.hidden"
        :index="item.path"
        @click="() => goRouter(item)"
      >
        <el-icon>
          <component :is="item.meta.icon"></component>
        </el-icon>
        <template #title>
          <span>{{ item.meta.title }}</span>
        </template>
      </el-menu-item>
    </template>
    <template v-if="item.children && item.children.length == 1">
      <el-menu-item
        v-show="!item.children[0].meta.hidden"
        :index="item.children[0].path"
        @click="() => goRouter(item.children[0])"
      >
        <el-icon>
          <component :is="item.children[0].meta.icon"></component>
        </el-icon>
        <template #title>
          <span>{{ item.children[0].meta.title }}</span>
        </template>
      </el-menu-item>
    </template>
    <el-sub-menu
      v-if="item.children && item.children.length > 1"
      :index="item.path"
    >
      <template #title>
        <el-icon>
          <component :is="item.meta.icon"></component>
        </el-icon>
        <span>{{ item.meta.title }}</span>
      </template>
      <Menu :menuList="item.children"></Menu>
    </el-sub-menu>
  </template>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

defineProps(['menuList']);

let $router = useRouter();

const goRouter = (vc: any) => {
  if (!vc?.path) return;
  $router.push(vc.path);
};
</script>
<script lang="ts">
export default {
  name: 'Menu',
};
</script>

<style scoped lang="scss"></style>
