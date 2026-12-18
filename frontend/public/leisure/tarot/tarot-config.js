/*
 * 站点级 LLM 解读配置。
 *
 * 默认采用“用户自带 API”模式：访客需要在塔罗页面里填写自己的
 * Endpoint、模型和 API Key，才会启用 AI 解读，不会消耗站长的积分。
 *
 * 如果你确实希望所有访客直接共用这个站点配置并消耗你的额度，
 * 才把 allowSharedEndpoint 改为 true，再填写 endpoint。
 *
 * 不要在这里写入要公开给所有访客使用的个人 API Key。
 */
window.TAROT_LLM_CONFIG = {
  allowSharedEndpoint: false,
  endpoint: "",
  apiKey: "",
  model: "your-model-name",

  // 请求超时后会静默回退到本地牌意，不会卡住页面。
  timeoutMs: 12000,

  // 可选：给自己的代理附加额外请求头。
  extraHeaders: {},

  // 可选：给自己的代理补充或覆盖请求体字段。
  requestBody: {},

  // 少数兼容接口不接受 response_format 时，可改为 false。
  useResponseFormat: true
};
