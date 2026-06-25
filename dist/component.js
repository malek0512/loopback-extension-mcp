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
exports.McpComponent = void 0;
const core_1 = require("@loopback/core");
const mcp_controller_1 = require("./controllers/mcp.controller");
const tool_registry_1 = require("./registry/tool-registry");
const metadata_scanner_1 = require("./registry/metadata-scanner");
const schema_generator_1 = require("./registry/schema-generator");
const json_rpc_handler_1 = require("./protocol/json-rpc.handler");
const message_router_1 = require("./protocol/message-router");
const tool_executor_1 = require("./execution/tool-executor");
const context_manager_1 = require("./execution/context-manager");
const result_formatter_1 = require("./execution/result-formatter");
const sse_transport_1 = require("./transport/sse.transport");
let McpComponent = class McpComponent {
    constructor(app) {
        this.app = app;
        this.controllers = [mcp_controller_1.McpController];
        // Bind all MCP services as singletons so state (tool registry, initialized flag) persists across requests
        this.app.bind('mcp.toolRegistry').toClass(tool_registry_1.ToolRegistry).inScope(core_1.BindingScope.SINGLETON);
        this.app.bind('mcp.metadataScanner').toClass(metadata_scanner_1.MetadataScanner).inScope(core_1.BindingScope.SINGLETON);
        this.app.bind('mcp.schemaGenerator').toClass(schema_generator_1.SchemaGenerator).inScope(core_1.BindingScope.SINGLETON);
        this.app.bind('mcp.jsonRpcHandler').toClass(json_rpc_handler_1.JsonRpcHandler).inScope(core_1.BindingScope.SINGLETON);
        this.app.bind('mcp.messageRouter').toClass(message_router_1.MessageRouter).inScope(core_1.BindingScope.SINGLETON);
        this.app.bind('mcp.toolExecutor').toClass(tool_executor_1.ToolExecutor).inScope(core_1.BindingScope.SINGLETON);
        this.app.bind('mcp.contextManager').toClass(context_manager_1.ContextManager).inScope(core_1.BindingScope.SINGLETON);
        this.app.bind('mcp.resultFormatter').toClass(result_formatter_1.ResultFormatter).inScope(core_1.BindingScope.SINGLETON);
        this.app.bind('mcp.sseTransport').toClass(sse_transport_1.SseTransport).inScope(core_1.BindingScope.SINGLETON);
        // Scan for MCP tools after application starts
        this.app.on('started', async () => {
            // Delay scanning to ensure all controllers are fully initialized
            setTimeout(async () => {
                try {
                    console.log('[MCP] Scanning for MCP tools...');
                    const scanner = await this.app.get('mcp.metadataScanner');
                    await scanner.scan();
                    const registry = await this.app.get('mcp.toolRegistry');
                    console.log(`[MCP] Tool scanning complete. Found ${registry.size} tools.`);
                }
                catch (error) {
                    console.error('[MCP] Error scanning tools:', error);
                }
            }, 100);
        });
    }
};
exports.McpComponent = McpComponent;
exports.McpComponent = McpComponent = __decorate([
    (0, core_1.injectable)({
        tags: { [core_1.ContextTags.KEY]: 'components.McpComponent' },
    }),
    __param(0, (0, core_1.inject)(core_1.CoreBindings.APPLICATION_INSTANCE)),
    __metadata("design:paramtypes", [core_1.Application])
], McpComponent);
//# sourceMappingURL=component.js.map