import { defineStore } from 'pinia';
import { reqGetC1, reqGetC2, reqGetC3 } from '@/api/product/attr';
import { ElMessage } from 'element-plus';
import type { CategoryResponseData } from '@/api/product/attr/type';
import type { CategoryState } from './type/type';

let useCategoryStore = defineStore('category', {
  state: (): CategoryState => {
    return {
      C1Arr: [],
      //一级分类选中的id
      C1Id: '',
      C2Arr: [],
      C2Id: '',
      C3Arr: [],
      C3Id: '',
    };
  },
  actions: {
    async getC1() {
      const res: CategoryResponseData = await reqGetC1();
      if (res.code === 200) {
        this.C1Arr = res.data;
      } else {
        ElMessage.error('获取一级分类失败');
      }
    },
    async getC2() {
      const res = await reqGetC2(this.C1Id);
      if (res.code === 200) {
        this.C2Arr = res.data;
      } else {
        ElMessage.error('获取二级分类失败');
      }
    },
    async getC3() {
      const res = await reqGetC3(this.C2Id);
      if (res.code === 200) {
        this.C3Arr = res.data;
      } else {
        ElMessage.error('获取三级分类失败');
      }
    },
  },
  getters: {},
});

export default useCategoryStore;
