"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageRouter = void 0;
const core_1 = require("@loopback/core");
const types_1 = require("./types");
const json_rpc_handler_1 = require("./json-rpc.handler");
const tool_registry_1 = require("../registry/tool-registry");
const tool_executor_1 = require("../execution/tool-executor");
let MessageRouter = class MessageRouter {
    constructor(jsonRpcHandler, toolRegistry, toolExecutor) {
        this.jsonRpcHandler = jsonRpcHandler;
        this.toolRegistry = toolRegistry;
        this.toolExecutor = toolExecutor;
        this.initialized = false;
        this.serverInfo = {
            name: 'LoopBack MCP Server',
            version: '1.0.0',
        };
    }
    async route(request) {
        try {
            this.jsonRpcHandler.validateRequest(request);
            // Handle initialization separately
            if (request.method === types_1.McpMethod.INITIALIZE) {
                return await this.handleInitialize(request);
            }
            // Route to appropriate handler
            switch (request.method) {
                case types_1.McpMethod.TOOLS_LIST:
                    return await this.handleToolsList(request);
                case types_1.McpMethod.TOOLS_CALL:
                    return await this.handleToolCall(request);
                default:
                    return this.jsonRpcHandler.createErrorResponse(request.id, types_1.McpErrorCode.METHOD_NOT_FOUND, `Method '${request.method}' not found`);
            }
        }
        catch (error) {
            return this.handleError(request.id, error);
        }
    }
    async handleInitialize(request) {
        const result = {
            protocolVersion: '2024-11-05',
            capabilities: {
                tools: {
                    listChanged: true,
                },
            },
            serverInfo: this.serverInfo,
        };
        this.initialized = true;
        return this.jsonRpcHandler.createResponse(request.id, result);
    }
    async handleToolsList(request) {
        const tools = this.toolRegistry.list();
        const result = {
            tools,
        };
        return this.jsonRpcHandler.createResponse(request.id, result);
    }
    async handleToolCall(request) {
        const { name, arguments: args } = request.params;
        const result = await this.toolExecutor.execute(name, args || {});
        return this.jsonRpcHandler.createResponse(request.id, result);
    }
    handleError(id, error) {
        let code = types_1.McpErrorCode.INTERNAL_ERROR;
        let message = 'Internal server error';
        let data;
        if (error.code && typeof error.code === 'number') {
            code = error.code;
            message = error.message || message;
            data = error.data;
        }
        else if (error instanceof Error) {
            message = error.message;
            data = {
                stack: error.stack,
            };
        }
        return this.jsonRpcHandler.createErrorResponse(id, code, message, data);
    }
};
exports.MessageRouter = MessageRouter;
exports.MessageRouter = MessageRouter = __decorate([
    (0, core_1.bind)({ scope: core_1.BindingScope.SINGLETON }),
    __param(0, (0, core_1.inject)('mcp.jsonRpcHandler')),
    __param(1, (0, core_1.inject)('mcp.toolRegistry')),
    __param(2, (0, core_1.inject)('mcp.toolExecutor')),
    __metadata("design:paramtypes", [json_rpc_handler_1.JsonRpcHandler,
        tool_registry_1.ToolRegistry,
        tool_executor_1.ToolExecutor])
], MessageRouter);
//# sourceMappingURL=message-router.js.map