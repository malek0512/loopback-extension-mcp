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
exports.ToolExecutor = void 0;
const core_1 = require("@loopback/core");
const tool_registry_1 = require("../registry/tool-registry");
const types_1 = require("../protocol/types");
const context_manager_1 = require("./context-manager");
const result_formatter_1 = require("./result-formatter");
let ToolExecutor = class ToolExecutor {
    constructor(toolRegistry, contextManager, resultFormatter) {
        this.toolRegistry = toolRegistry;
        this.contextManager = contextManager;
        this.resultFormatter = resultFormatter;
    }
    async execute(toolName, args) {
        // Get tool descriptor
        const descriptor = this.toolRegistry.get(toolName);
        if (!descriptor) {
            throw {
                code: types_1.McpErrorCode.TOOL_NOT_FOUND,
                message: `Tool '${toolName}' not found`,
            };
        }
        try {
            // Create execution context
            const context = this.contextManager.createContext(toolName, args);
            // Execute pre-hooks (if any)
            // await this.executePreHooks(context);
            // Execute the tool
            const result = await descriptor.handler(args);
            // Execute post-hooks (if any)
            // await this.executePostHooks(context, result);
            // Format result
            const formattedResult = this.resultFormatter.format(result);
            return {
                content: formattedResult,
                isError: false,
            };
        }
        catch (error) {
            // Format error
            const errorContent = this.resultFormatter.formatError(error);
            return {
                content: errorContent,
                isError: true,
            };
        }
    }
};
exports.ToolExecutor = ToolExecutor;
exports.ToolExecutor = ToolExecutor = __decorate([
    (0, core_1.bind)({ scope: core_1.BindingScope.SINGLETON }),
    __param(0, (0, core_1.inject)('mcp.toolRegistry')),
    __param(1, (0, core_1.inject)('mcp.contextManager')),
    __param(2, (0, core_1.inject)('mcp.resultFormatter')),
    __metadata("design:paramtypes", [tool_registry_1.ToolRegistry,
        context_manager_1.ContextManager,
        result_formatter_1.ResultFormatter])
], ToolExecutor);
//# sourceMappingURL=tool-executor.js.map