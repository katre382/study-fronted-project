<template>
  <category :sence="sence"></category>
  <el-card>
    <div v-show="sence == 1">
      <el-button
        icon="Plus"
        type="primary"
        :disabled="!categoryStore.C3Id"
        @click="routerAddAttr"
        >添加属性分类</el-button
      >
      <el-table border style="margin: 10px 0px" :data="AttrArr">
        <el-table-column
          type="index"
          label="序号"
          width="80px"
          align="center"
        ></el-table-column>
        <el-table-column label="属性名称" prop="attrName"></el-table-column>
        <el-table-column label="属性值名称">
          <template #="{ row, $index }">
            <el-tag
              style="margin: 5px"
              v-for="(item, index) in row.attrValueList"
              type="primary"
              :key="item.id"
              >{{ item.valueName }}</el-tag
            >
          </template>
        </el-table-column>
        <el-table-column label="操作">
          <template #="{ row }">
            <el-button
              type="primary"
              icon="Edit"
              size="small"
              @click="editAttr(row)"
            ></el-button>
            <el-popconfirm
              :title="`你确定要删除${row.attrName}吗`"
              @confirm="deleteAttrInfo(row.id)"
              width="200px"
            >
              <template #reference>
                <el-button
                  type="primary"
                  icon="Delete"
                  size="small"
                ></el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div v-show="sence == 0">
      <el-form inline>
        <el-form-item label="属性名称">
          <el-input
            placeholder="请输入属性名称"
            v-model="AttrParams.attrName"
          ></el-input>
        </el-form-item>
      </el-form>
      <el-button
        :disabled="AttrParams.attrName ? false : true"
        @click="addAttrInfo"
        type="primary"
        icon="Plus"
        >添加属性值</el-button
      >
      <el-button type="primary" @click="cancel">取消</el-button>
      <el-table
        border
        style="margin: 10px 0px"
        :data="AttrParams.attrValueList"
      >
        <el-table-column
          label="序号"
          type="index"
          width="80px"
          align="center"
        ></el-table-column>
        <el-table-column label="属性值">
          <template #="{ row, $index }">
            <el-input
              :ref="(vc: any) => (inputArr[$index] = vc)"
              v-if="row.flag"
              placeholder="请输入属性值"
              v-model="row.valueName"
              @blur="toLook(row, $index)"
            ></el-input>
            <div v-else @click="toEdit(row, $index)">{{ row.valueName }}</div>
          </template>
        </el-table-column>
        <el-table-column label="操作">
          <template #="{ row, index }">
            <el-button
              type="primary"
              icon="Delete"
              @click="removeAttrInfo(index)"
            ></el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-button
        type="primary"
        @click="saveAttrInfo"
        :disabled="AttrParams.attrValueList.length > 0 ? false : true"
        >保存</el-button
      >
      <el-button type="primary" @click="cancel">取消</el-button>
    </div>
  </el-card>
</template>

<script setup lang="ts">
import category from '@/components/category/index.vue';
import useCategoryStore from '@/store/modules/category';
import { watch, ref, reactive, nextTick, onBeforeUnmount } from 'vue';
import {
  reqGetAttr,
  addOrUpdateAttr,
  deleteAttr,
} from '@/api/product/attr/index';
import type {
  AttrResponseData,
  Attr,
  AttrValue,
} from '@/api/product/attr/type';
import { ElMessage } from 'element-plus';

let categoryStore = useCategoryStore();

let AttrArr = ref<Attr[]>([]);
let sence = ref<number>(1);
let AttrParams = reactive<Attr>({
  attrName: '',
  categoryId: '',
  categoryLevel: 3,
  attrValueList: [],
});

let inputArr = ref<any>([]);

watch(
  () => categoryStore.C3Id,
  () => {
    AttrArr.value = [];
    if (!categoryStore.C3Id) return;
    getAttr();
  },
);

const getAttr = async () => {
  const { C1Id, C2Id, C3Id } = categoryStore;
  const res: AttrResponseData = await reqGetAttr(C1Id, C2Id, C3Id);
  if (res.code === 200) {
    AttrArr.value = res.data;
  } else {
    ElMessage.error(res.message);
  }
};

const editAttr = (row: Attr) => {
  sence.value = 0;
  Object.assign(AttrParams, JSON.parse(JSON.stringify(row)));
};

const cancel = () => {
  sence.value = 1;
};

const addAttrInfo = () => {
  AttrParams.attrValueList.push({
    valueName: '',
    flag: true,
  });

  nextTick(() => {
    inputArr.value[AttrParams.attrValueList.length - 1].focus();
  });
};

const saveAttrInfo = async () => {
  const res: any = await addOrUpdateAttr(AttrParams);
  if (res.code === 200) {
    sence.value = 1;
    ElMessage.success(AttrParams.id ? '修改成功' : '新增成功');
    getAttr();
  } else {
    ElMessage.error(AttrParams.id ? '修改失败' : '新增失败');
  }
};

const routerAddAttr = () => {
  sence.value = 0;
  Object.assign(AttrParams, {
    attrName: '',
    categoryId: categoryStore.C3Id,
    categoryLevel: 3,
    attrValueList: [],
  });
};

const toLook = (row: AttrValue, index: number) => {
  if (row.valueName.trim() === '') {
    ElMessage.error('属性值不能为空');
    AttrParams.attrValueList.splice(index, 1);
    return;
  }

  const repeat = AttrParams.attrValueList.find((item) => {
    if (item != row) {
      return item.valueName === row.valueName;
    }
  });

  if (repeat) {
    AttrParams.attrValueList.splice(index, 1);
    ElMessage.error('属性值名称不能重复');
    return;
  }
  row.flag = false;
};

const toEdit = (row: AttrValue, index: number) => {
  row.flag = true;
  nextTick(() => {
    inputArr.value[index].focus();
  });
};

const removeAttrInfo = (index: number) => {
  AttrParams.attrValueList.splice(index, 1);
};

const deleteAttrInfo = async (id: number) => {
  const res: any = await deleteAttr(id);
  if (res.code === 200) {
    ElMessage.success('删除成功');
    getAttr();
  } else {
    ElMessage.error('删除失败');
  }
};

onBeforeUnmount(() => {
  categoryStore.$reset();
});
</script>

<style scoped></style>
