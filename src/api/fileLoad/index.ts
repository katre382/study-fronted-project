import request from '@/utils/request';

export const fileUpload = (data: FormData) => {
  return request({
    url: '/admin/product/fileUpload',
    method: 'post',
    data: data,
  });
};
