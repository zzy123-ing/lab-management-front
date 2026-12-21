// js/api.js —— 统一接口调用层
// 说明：当前页面数据来自 js/mock.js；后端联调时把 USE_MOCK 改为 false，并把页面里的 mock 调用替换为 api.xxx()

import { getToken } from './auth.js';

export const API_CONFIG = {
  BASE_URL: 'http://localhost:8080/api', // 换成本机或服务器地址即可
  TIMEOUT: 8000,
  USE_MOCK: true // true = 使用 mock 数据层；false = 调真实接口
};

export async function request(path, { method = 'GET', data = null, auth = true } = {}) {
  if (API_CONFIG.USE_MOCK) {
    throw new Error('当前为 Mock 数据模式，请在 js/api.js 中把 USE_MOCK 改为 false');
  }

  const url = API_CONFIG.BASE_URL.replace(/\/$/, '') + path;
  const headers = { 'Content-Type': 'application/json' };

  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = 'Bearer ' + token;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);

  try {
    const res = await fetch(url, {
      method,
      headers,
      body: data ? JSON.stringify(data) : null,
      signal: controller.signal
    });

    if (res.status === 401) throw new Error('登录状态已失效，请重新登录');
    if (res.status === 403) throw new Error('无权限访问该资源');
    if (res.status === 404) throw new Error('接口不存在，请检查请求地址');
    if (!res.ok) throw new Error('接口异常：HTTP ' + res.status);

    const json = await res.json();
    if (json && json.code && json.code !== 200) {
      throw new Error(json.msg || '业务处理失败');
    }
    return json;
  } catch (err) {
    if (err.name === 'AbortError') throw new Error('请求超时，请检查网络或后端服务');
    throw new Error(err.message || '网络异常');
  } finally {
    clearTimeout(timer);
  }
}

export const api = {
  // 账号
  login: data => request('/user/login', { method: 'POST', data, auth: false }),
  me: () => request('/user/me'),

  // 实验室
  getLabs: params => request('/lab/list?' + new URLSearchParams(params || {}).toString()),
  getLabDetail: id => request('/lab/' + id),
  createLabRequest: data => request('/lab/request', { method: 'POST', data }),
  getLabRequests: () => request('/lab/request/list'),
  auditLabRequest: (id, pass, reason) => request('/lab/request/' + id + '/audit', { method: 'PUT', data: { pass, reason } }),

  // 预约
  getBookings: () => request('/booking/list'),
  createBooking: data => request('/booking', { method: 'POST', data }),
  withdrawBooking: id => request('/booking/' + id + '/withdraw', { method: 'PUT' }),
  cancelBooking: id => request('/booking/' + id + '/cancel', { method: 'PUT' }),
  auditBooking: (id, pass, reason) => request('/booking/' + id + '/audit', { method: 'PUT', data: { pass, reason } }),
  submitUseConfirm: (id, data) => request('/booking/' + id + '/use-confirm', { method: 'POST', data }),

  // 异常
  getExceptions: () => request('/exception/list'),
  handleException: (id, result) => request('/exception/' + id + '/handle', { method: 'PUT', data: { result } }),

  // 设备
  getEquipments: params => request('/equipment/list?' + new URLSearchParams(params || {}).toString()),
  submitBorrow: data => request('/borrow', { method: 'POST', data }),
  getBorrowRequests: () => request('/borrow/list'),
  auditBorrow: (id, pass, reason) => request('/borrow/' + id + '/audit', { method: 'PUT', data: { pass, reason } }),
  deliverBorrow: (id, data) => request('/borrow/' + id + '/deliver', { method: 'PUT', data }),
  acceptReturn: (id, data) => request('/borrow/' + id + '/return', { method: 'PUT', data }),

  // 消息
  getMessages: () => request('/message/list'),
  readMessage: id => request('/message/' + id + '/read', { method: 'PUT' }),
  readAllMessages: () => request('/message/read-all', { method: 'PUT' }),

  // 账号角色
  getUsers: () => request('/user/list'),
  setUserRole: (id, role) => request('/user/' + id + '/role', { method: 'PUT', data: { role } })
};
