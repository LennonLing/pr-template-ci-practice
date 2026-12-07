'use strict';

// 健康检查的响应体：版本号来自环境变量 APP_VERSION，没设就是 unknown
function healthBody(version = process.env.APP_VERSION) {
  return { status: 'ok', version: version || 'unknown' };
}

module.exports = { healthBody };
