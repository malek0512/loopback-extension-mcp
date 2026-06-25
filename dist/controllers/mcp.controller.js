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
exports.McpController = void 0;
const core_1 = require("@loopback/core");
const rest_1 = require("@loopback/rest");
const message_router_1 = require("../protocol/message-router");
const sse_transport_1 = require("../transport/sse.transport");
let McpController = class McpController {
    constructor(messageRouter, sseTransport) {
        this.messageRouter = messageRouter;
        this.sseTransport = sseTransport;
    }
    async handleMessage(request) {
        return this.messageRouter.route(request);
    }
    async handleSse(req, res) {
        return this.sseTransport.handleConnection(req, res);
    }
    async health() {
        return {
            status: 'ok',
            timestamp: Date.now(),
        };
    }
};
exports.McpController = McpController;
__decorate([
    (0, rest_1.post)('/mcp'),
    __param(0, (0, rest_1.requestBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], McpController.prototype, "handleMessage", null);
__decorate([
    (0, rest_1.get)('/mcp/sse'),
    __param(0, (0, core_1.inject)(rest_1.RestBindings.Http.REQUEST)),
    __param(1, (0, core_1.inject)(rest_1.RestBindings.Http.RESPONSE)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], McpController.prototype, "handleSse", null);
__decorate([
    (0, rest_1.get)('/mcp/health'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], McpController.prototype, "health", null);
exports.McpController = McpController = __decorate([
    __param(0, (0, core_1.inject)('mcp.messageRouter')),
    __param(1, (0, core_1.inject)('mcp.sseTransport')),
    __metadata("design:paramtypes", [message_router_1.MessageRouter,
        sse_transport_1.SseTransport])
], McpController);
//# sourceMappingURL=mcp.controller.js.map