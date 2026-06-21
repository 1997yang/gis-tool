import service from './service';

/**
 * 封装统一的 API 请求工具
 * @param {string} url 请求地址
 * @param {string} method 请求方法 (GET, POST, PUT, DELETE)
 * @param {object} data 请求参数 (体参数)
 * @param {object} params 请求参数 (URL参数)
 * @returns {Promise}
 */
const requestUtil = (url, method = 'GET', data = {}, params = {}) => {
  return service({
    url,
    method,
    data: method !== 'GET' ? data : {},
    params: method === 'GET' ? data : params // 自动识别 data 作为 params 处理 GET 请求
  });
};

// 具体的业务接口模块示例（与你前面的 GIS 聊天大模型匹配）
export const apiService = {
  // 聊天对话接口
  chatAgent: (data) => requestUtil('/chat/searchPoi', 'POST', data),
  
  // 如果还有其他不需要走大模型的常规接口，也可以在这里扩展
  getPoiList: (params) => requestUtil('/chat/list', 'GET', params)
};