"use strict";
// ============================================================================
// JSON-RPC 2.0 Base Types
// ============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.McpErrorCode = exports.McpMethod = void 0;
// ============================================================================
// MCP Protocol Messages
// ============================================================================
var McpMethod;
(function (McpMethod) {
    // Initialization
    McpMethod["INITIALIZE"] = "initialize";
    McpMethod["INITIALIZED"] = "initialized";
    // Tools
    McpMethod["TOOLS_LIST"] = "tools/list";
    McpMethod["TOOLS_CALL"] = "tools/call";
    // Resources
    McpMethod["RESOURCES_LIST"] = "resources/list";
    McpMethod["RESOURCES_READ"] = "resources/read";
    McpMethod["RESOURCES_SUBSCRIBE"] = "resources/subscribe";
    McpMethod["RESOURCES_UNSUBSCRIBE"] = "resources/unsubscribe";
    // Prompts
    McpMethod["PROMPTS_LIST"] = "prompts/list";
    McpMethod["PROMPTS_GET"] = "prompts/get";
    // Logging
    McpMethod["LOGGING_SET_LEVEL"] = "logging/setLevel";
    // Notifications
    McpMethod["NOTIFICATION_CANCELLED"] = "notifications/cancelled";
    McpMethod["NOTIFICATION_PROGRESS"] = "notifications/progress";
    McpMethod["NOTIFICATION_MESSAGE"] = "notifications/message";
    McpMethod["NOTIFICATION_RESOURCES_UPDATED"] = "notifications/resources/updated";
    McpMethod["NOTIFICATION_RESOURCES_LIST_CHANGED"] = "notifications/resources/list_changed";
    McpMethod["NOTIFICATION_TOOLS_LIST_CHANGED"] = "notifications/tools/list_changed";
    McpMethod["NOTIFICATION_PROMPTS_LIST_CHANGED"] = "notifications/prompts/list_changed";
})(McpMethod || (exports.McpMethod = McpMethod = {}));
// ============================================================================
// Error Codes
// ============================================================================
var McpErrorCode;
(function (McpErrorCode) {
    // Standard JSON-RPC errors
    McpErrorCode[McpErrorCode["PARSE_ERROR"] = -32700] = "PARSE_ERROR";
    McpErrorCode[McpErrorCode["INVALID_REQUEST"] = -32600] = "INVALID_REQUEST";
    McpErrorCode[McpErrorCode["METHOD_NOT_FOUND"] = -32601] = "METHOD_NOT_FOUND";
    McpErrorCode[McpErrorCode["INVALID_PARAMS"] = -32602] = "INVALID_PARAMS";
    McpErrorCode[McpErrorCode["INTERNAL_ERROR"] = -32603] = "INTERNAL_ERROR";
    // MCP-specific errors
    McpErrorCode[McpErrorCode["TOOL_NOT_FOUND"] = -32001] = "TOOL_NOT_FOUND";
    McpErrorCode[McpErrorCode["TOOL_EXECUTION_ERROR"] = -32002] = "TOOL_EXECUTION_ERROR";
    McpErrorCode[McpErrorCode["RESOURCE_NOT_FOUND"] = -32003] = "RESOURCE_NOT_FOUND";
    McpErrorCode[McpErrorCode["RESOURCE_ACCESS_DENIED"] = -32004] = "RESOURCE_ACCESS_DENIED";
    McpErrorCode[McpErrorCode["PROMPT_NOT_FOUND"] = -32005] = "PROMPT_NOT_FOUND";
    McpErrorCode[McpErrorCode["INVALID_TOOL_ARGUMENTS"] = -32006] = "INVALID_TOOL_ARGUMENTS";
})(McpErrorCode || (exports.McpErrorCode = McpErrorCode = {}));
//# sourceMappingURL=types.js.map