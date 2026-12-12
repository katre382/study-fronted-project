import request from '@/utils/request';
import type { CategoryResponseData, AttrResponseData, Attr } from './type';

enum API {
  C1_URL = '/admin/product/getCategory1',
  C2_URL = '/admin/product/getCategory2/',
  C3_URL = '/admin/product/getCategory3/',
  ATTR_URL = '/admin/product/attrInfoList/',
  ADDORUPDATE_URL = '/admin/product/saveAttrInfo',
  DELETE_URL = '/admin/product/deleteAttr/',
}

export const reqGetC1 = () =>
  request.get<any, CategoryResponseData>(API.C1_URL);

export const reqGetC2 = (id: number | string) =>
  request.get<any, CategoryResponseData>(API.C2_URL + id);

export const reqGetC3 = (id: number | string) =>
  request.get<any, CategoryResponseData>(API.C3_URL + id);

export const reqGetAttr = (
  C1Id: string | number,
  C2Id: string | number,
  C3Id: string | number,
) =>
  request.get<any, AttrResponseData>(API.ATTR_URL + `${C1Id}/${C2Id}/${C3Id}`);

export const addOrUpdateAttr = (data: Attr) =>
  request.post(API.ADDORUPDATE_URL, data);

export const deleteAttr = (attrId: number) =>
  request.delete(API.DELETE_URL + attrId);
