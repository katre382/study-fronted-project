import request from '@/utils/request';
import type { HasSpuResponseData } from '@/api/product/spu/type';

enum API {
  QUERYSPU_URL = '/admin/product/',
}

//获取spu信息
export const querySpuInfo = (
  page: number,
  limit: number,
  category3Id: number | string,
) =>
  request.get<any, HasSpuResponseData>(
    API.QUERYSPU_URL + `${page}/${limit}?category3Id=${category3Id}`,
  );
