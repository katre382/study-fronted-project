import type { RouteRecordRaw } from 'vue-router';
import type { CategoryObj } from '@/api/product/attr/type';

export interface UserState {
  token: string | null;
  menuRoutes: RouteRecordRaw[];
  username: string;
  avatar: string;
}

export interface CategoryState {
  C1Arr: CategoryObj[];
  C1Id: string | number;
  C2Arr: CategoryObj[];
  C2Id: string | number;
  C3Arr: CategoryObj[];
  C3Id: string | number;
}
