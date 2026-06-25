import { JsonSchema } from '../protocol/types';
export declare const MCP_TOOL_METADATA_KEY = "mcp:tool";
export interface McpToolMetadata {
    name: string;
    description?: string;
    inputSchema?: JsonSchema;
    preHook?: {
        binding?: string;
        function?: Function;
    };
    postHook?: {
        binding?: string;
        function?: Function;
    };
}
export declare function mcpTool(metadata: McpToolMetadata): MethodDecorator;
export declare namespace McpToolMetadata {
    function getMetadata(target: Object, methodName: string): McpToolMetadata | undefined;
    function getAllMetadata(target: Object): Map<string, McpToolMetadata>;
}
//# sourceMappingURL=mcp-tool.decorator.d.ts.map