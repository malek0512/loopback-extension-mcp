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
exports.SseTransport = void 0;
const core_1 = require("@loopback/core");
const message_router_1 = require("../protocol/message-router");
let SseTransport = class SseTransport {
    constructor(messageRouter) {
        this.messageRouter = messageRouter;
    }
    async handleConnection(req, res) {
        // Set SSE headers
        res.setHeader('Content-Type', 'text/event-stream');
        res.setHeader('Cache-Control', 'no-cache');
        res.setHeader('Connection', 'keep-alive');
        res.setHeader('Access-Control-Allow-Origin', '*');
        // Send initial connection event
        this.sendEvent(res, 'connected', { message: 'MCP Server connected' });
        // Handle incoming messages
        req.on('data', async (chunk) => {
            try {
                const message = JSON.parse(chunk.toString());
                const response = await this.messageRouter.route(message);
                this.sendEvent(res, 'message', response);
            }
            catch (error) {
                this.sendEvent(res, 'error', {
                    message: 'Failed to process message',
                    error: error instanceof Error ? error.message : String(error),
                });
            }
        });
        // Handle connection close
        req.on('close', () => {
            console.log('SSE connection closed');
        });
        // Keep connection alive
        const keepAliveInterval = setInterval(() => {
            this.sendEvent(res, 'ping', { timestamp: Date.now() });
        }, 30000);
        req.on('close', () => {
            clearInterval(keepAliveInterval);
        });
    }
    sendEvent(res, event, data) {
        res.write(`event: ${event}\n`);
        res.write(`data: ${JSON.stringify(data)}\n\n`);
    }
};
exports.SseTransport = SseTransport;
exports.SseTransport = SseTransport = __decorate([
    (0, core_1.bind)({ scope: core_1.BindingScope.SINGLETON }),
    __param(0, (0, core_1.inject)('mcp.messageRouter')),
    __metadata("design:paramtypes", [message_router_1.MessageRouter])
], SseTransport);
//# sourceMappingURL=sse.transport.js.map