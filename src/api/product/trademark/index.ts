import request from '@/utils/request';
import type { trademarkResponseData, Trademark } from './type';

enum API {
  TRADEMARK_URL = '/admin/product/baseTrademark/',
  ADDTRADEMARK_URL = '/admin/product/baseTrademark/save',
  UPDATETRADEMARK_URL = '/admin/product/baseTrademark/update',
  DELETE_URL = '/admin/product/baseTrademark/remove/',
}

export const reqHasTrademark = (page: number, limit: number) =>
  request.get<any, trademarkResponseData>(
    API.TRADEMARK_URL + `${page}/${limit}`,
  );

export const addOrUpdateTrademark = (data: Trademark) => {
  if (data.id) {
    return request.put(API.UPDATETRADEMARK_URL, data);
  } else {
    return request.post(API.ADDTRADEMARK_URL, data);
  }
};

export const reqDeleteTrademark = (id: number) => {
  return request<any, any>({
    method: 'delete',
    url: API.DELETE_URL + `${id}`,
  });
};
