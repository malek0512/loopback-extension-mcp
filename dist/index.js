"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MCP_TOOL_METADATA_KEY = exports.mcpTool = exports.McpComponent = void 0;
var component_1 = require("./component");
Object.defineProperty(exports, "McpComponent", { enumerable: true, get: function () { return component_1.McpComponent; } });
var mcp_tool_decorator_1 = require("./decorators/mcp-tool.decorator");
Object.defineProperty(exports, "mcpTool", { enumerable: true, get: function () { return mcp_tool_decorator_1.mcpTool; } });
var mcp_tool_decorator_2 = require("./decorators/mcp-tool.decorator");
Object.defineProperty(exports, "MCP_TOOL_METADATA_KEY", { enumerable: true, get: function () { return mcp_tool_decorator_2.MCP_TOOL_METADATA_KEY; } });
__exportStar(require("./protocol/types"), exports);
//# sourceMappingURL=index.js.map