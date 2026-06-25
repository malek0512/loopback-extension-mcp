"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JsonRpcHandler = void 0;
const core_1 = require("@loopback/core");
const types_1 = require("./types");
let JsonRpcHandler = class JsonRpcHandler {
    createResponse(id, result) {
        return {
            jsonrpc: '2.0',
            id,
            result,
        };
    }
    createErrorResponse(id, code, message, data) {
        return {
            jsonrpc: '2.0',
            id: id ?? null,
            error: {
                code,
                message,
                data,
            },
        };
    }
    validateRequest(request) {
        if (!this.isValidRequest(request)) {
            throw this.createError(types_1.McpErrorCode.INVALID_REQUEST, 'Invalid JSON-RPC request');
        }
        return request;
    }
    isValidRequest(request) {
        if (typeof request !== 'object' || request === null) {
            return false;
        }
        const req = request;
        return (req.jsonrpc === '2.0' &&
            typeof req.method === 'string' &&
            (req.id === undefined ||
                typeof req.id === 'string' ||
                typeof req.id === 'number'));
    }
    createError(code, message, data) {
        return {
            code,
            message,
            data,
        };
    }
    isNotification(request) {
        return request.id === undefined;
    }
};
exports.JsonRpcHandler = JsonRpcHandler;
exports.JsonRpcHandler = JsonRpcHandler = __decorate([
    (0, core_1.bind)({ scope: core_1.BindingScope.SINGLETON })
], JsonRpcHandler);
//# sourceMappingURL=json-rpc.handler.js.map