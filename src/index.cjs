'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	recognizeResidentRegister: { path: "/rest/ocr_identi4", method: "POST" },
};

/** 주민등록등본 텍스트 추출 */
function recognizeResidentRegister(input, options) {
	return request(OPS.recognizeResidentRegister, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		recognizeResidentRegister: bind(recognizeResidentRegister),
	};
}

module.exports = recognizeResidentRegister;
module.exports.default = recognizeResidentRegister;
Object.assign(module.exports, { recognizeResidentRegister, createClient, ApickError });
