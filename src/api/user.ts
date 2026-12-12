import request from '../utils/request'

export const login = (data: { username: string, password: string }) => request({
  url: '/user/login',
  method: 'post',
  data
})