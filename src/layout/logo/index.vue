<template>
  <div class="logo">
    <img :src="setting.image" />
    <p style="white-space: nowrap">
      {{ setting.title }}
    </p>
  </div>
</template>

<script setup lang="ts">
import setting from '@/setting';
</script>

<style scoped lang="scss">
.logo {
  width: 100%;
  height: 50px;
  display: flex;
  align-items: center;
  color: white;
  padding: 10px;
  img {
    width: 40px;
    height: 40px;
  }
  p {
    font-size: 20px;
    margin-left: 10px;
  }
}
</style>
