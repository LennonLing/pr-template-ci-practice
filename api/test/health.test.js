'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { healthBody } = require('../src/health.js');

test('没设 APP_VERSION 时版本是 unknown', () => {
  assert.deepEqual(healthBody(undefined), { status: 'ok', version: 'unknown' });
});

test('设了版本就原样返回', () => {
  assert.deepEqual(healthBody('1.2.3'), { status: 'ok', version: '1.2.3' });
});
