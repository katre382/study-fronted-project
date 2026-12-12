<template>
  <router-view v-slot="{ Component }">
    <transition name="fade">
      <component :is="Component" v-if="flag"></component>
    </transition>
  </router-view>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue';
import useLayoutSettingStore from '@/store/modules/setting';

let flag = ref(true);
let layoutStore = useLayoutSettingStore();

watch(
  () => layoutStore.refsh,
  () => {
    flag.value = false;
    nextTick(() => {
      flag.value = true;
    });
  },
);
</script>

<style scoped>
.fade-enter-from {
  opacity: 0;
}
.fade-enter-active {
  transition: all 0.8s;
}
.fade-enter-to {
  opacity: 1;
}
</style>
