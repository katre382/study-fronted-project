<template>
  <el-card style="margin: 10px 0">
    <el-form :inline="true">
      <el-form-item label="一级分类" style="width: 240px">
        <el-select
          placeholder="请选择"
          v-model="categoryStore.C1Id"
          @change="handleC1Change"
          :disabled="sence != 0 ? false : true"
        >
          <el-option
            v-for="item in categoryStore.C1Arr"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="二级分类" style="width: 240px">
        <el-select
          placeholder="请选择"
          v-model="categoryStore.C2Id"
          @change="handlerC2Change"
          :disabled="sence == 0 ? true : false"
        >
          <el-option
            v-for="item in categoryStore.C2Arr"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="三级分类" style="width: 240px">
        <el-select
          placeholder="请选择"
          :disabled="sence == 0 ? true : false"
          v-model="categoryStore.C3Id"
        >
          <el-option
            v-for="item in categoryStore.C3Arr"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          ></el-option>
        </el-select>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import useCategoryStore from '@/store/modules/category';

defineProps(['sence']);

let categoryStore = useCategoryStore();

onMounted(() => {
  categoryStore.getC1();
});

const handleC1Change = () => {
  categoryStore.C2Id = '';
  categoryStore.C3Arr = [];
  categoryStore.C3Id = '';
  categoryStore.getC2();
};

const handlerC2Change = () => {
  categoryStore.C3Id = '';
  categoryStore.getC3();
};
</script>

<style scoped></style>
