"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.McpToolMetadata = exports.MCP_TOOL_METADATA_KEY = void 0;
exports.mcpTool = mcpTool;
const core_1 = require("@loopback/core");
exports.MCP_TOOL_METADATA_KEY = 'mcp:tool';
function mcpTool(metadata) {
    return core_1.MethodDecoratorFactory.createDecorator(exports.MCP_TOOL_METADATA_KEY, metadata, { decoratorName: '@mcpTool' });
}
var McpToolMetadata;
(function (McpToolMetadata) {
    function getMetadata(target, methodName) {
        return core_1.MetadataInspector.getMethodMetadata(exports.MCP_TOOL_METADATA_KEY, target, methodName);
    }
    McpToolMetadata.getMetadata = getMetadata;
    function getAllMetadata(target) {
        const metadata = new Map();
        const proto = Object.getPrototypeOf(target);
        const methodNames = Object.getOwnPropertyNames(proto).filter(name => typeof proto[name] === 'function' && name !== 'constructor');
        for (const methodName of methodNames) {
            const toolMetadata = getMetadata(target, methodName);
            if (toolMetadata) {
                metadata.set(methodName, toolMetadata);
            }
        }
        return metadata;
    }
    McpToolMetadata.getAllMetadata = getAllMetadata;
})(McpToolMetadata || (exports.McpToolMetadata = McpToolMetadata = {}));
//# sourceMappingURL=mcp-tool.decorator.js.map