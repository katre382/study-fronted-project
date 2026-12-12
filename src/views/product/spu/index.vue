<template>
  <div>
    <Category :sence="sence"></Category>
    <el-card style="margin-top: 5px">
      <div v-show="sence === 1">
        <el-button
          type="primary"
          icon="Plus"
          :disabled="categoryStore.C3Id ? false : true"
          >添加SPU</el-button
        >
        <el-table style="margin: 30px 0" border="true" :data="spuInfoArr">
          <el-table-column
            label="序号"
            type="index"
            align="center"
            width="80px"
          ></el-table-column>
          <el-table-column label="SPU名称" prop="spuName"></el-table-column>
          <el-table-column
            label="SPU描述"
            prop="description"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column label="SPU操作">
            <template #="{ row }">
              <el-button
                type="primary"
                size="small"
                icon="Plus"
                title="添加SKU"
              ></el-button>
              <el-button
                type="primary"
                size="small"
                icon="Edit"
                title="编辑SPU"
              ></el-button>
              <el-button
                type="primary"
                size="small"
                icon="View"
                title="查看SKU"
              ></el-button>
              <el-button
                type="primary"
                size="small"
                icon="Delete"
                title="删除SPU"
              ></el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          v-model:current-page="pageNow"
          v-model:page-size="pageSize"
          :page-sizes="[3, 5, 7, 10]"
          :background="true"
          layout="prev, pager, next, jumper, ->, total, sizes"
          :total="total"
          @current-change="getSpuInfo"
          @size-change="getSpuInfo"
        />
      </div>
      <SpuForm v-show="sence === 2"></SpuForm>
      <SkuForm v-show="sence === 3"></SkuForm>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import SkuForm from './skuForm.vue';
import SpuForm from './spuForm.vue';
import useCategoryStore from '@/store/modules/category';
import { querySpuInfo } from '@/api/product/spu';
import type { HasSpuResponseData, Records } from '@/api/product/spu/type';
import { ElMessage } from 'element-plus';

let categoryStore = useCategoryStore();
//选择器参数
let sence = ref<number>(2);
//分页参数
let pageNow = ref<number>(1);
let pageSize = ref<number>(3);
let total = ref<number>(0);

//表单数据
let spuInfoArr = ref<Records>([]);

//监听
watch(
  () => categoryStore.C3Id,
  () => {
    if (!categoryStore.C3Id) {
      return;
    }
    getSpuInfo();
  },
);

const getSpuInfo = async (page = 1) => {
  pageNow.value = page;
  const res: HasSpuResponseData = await querySpuInfo(
    pageNow.value,
    pageSize.value,
    categoryStore.C3Id,
  );

  if (res.code === 200) {
    total.value = res.data.total;
    spuInfoArr.value = res.data.records;
  } else {
    ElMessage.error(res.message);
  }
};
</script>

<style scoped></style>
