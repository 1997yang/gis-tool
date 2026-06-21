import axios from 'axios';
import { message } from 'antd';

// 创建 axios 实例
const service = axios.create({
  baseURL: 'http://localhost:8080/ai/api', // 根据你的实际接口前缀调整
  timeout: 30000,  // 请求超时时间
  headers: {
    'Content-Type': 'application/json;charset=utf-8'
  }
});

// 请求拦截器
service.interceptors.request.use(
  config => {
    // 在发送请求之前做些什么，例如从 localStorage 获取 token 并携带
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    // 对请求错误做些什么
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// 响应拦截器
service.interceptors.response.use(
  response => {
    // 直接返回 res.data，也可以根据后端结构（如 { code, data, message }）进行拆解
    const res = response.data;
    
    // 自定义状态码判断，例如 code 不是 200 视为异常
    if (res.code && res.code !== 200) {
      message.error(res.message || '系统出错');
      return Promise.reject(new Error(res.message || 'Error'));
    } else {
      return res;
    }
  },
  error => {
    // 处理 HTTP 状态码异常，如 401、404、500 等
    if (error.response) {
      const status = error.response.status;
      switch (status) {
        case 401:
          message.error('登录过期，请重新登录');
          // 可选：清除 token 并跳转到登录页
          break;
        case 403:
          message.error('拒绝访问');
          break;
        case 404:
          message.error('请求地址出错');
          break;
        case 500:
          message.error('服务器内部错误');
          break;
        default:
          message.error(error.response.data.message || '网络请求失败');
      }
    } else {
      message.error('网络连接异常，请检查网络设置');
    }
    return Promise.reject(error);
  }
);

export default service;