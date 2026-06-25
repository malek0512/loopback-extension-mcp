import { JsonRpcRequest, JsonRpcResponse, JsonRpcError, McpErrorCode } from './types';
export declare class JsonRpcHandler {
    createResponse(id: string | number, result: unknown): JsonRpcResponse;
    createErrorResponse(id: string | number | undefined, code: McpErrorCode, message: string, data?: unknown): JsonRpcResponse;
    validateRequest(request: unknown): JsonRpcRequest;
    private isValidRequest;
    createError(code: McpErrorCode, message: string, data?: unknown): JsonRpcError;
    isNotification(request: JsonRpcRequest): boolean;
}
//# sourceMappingURL=json-rpc.handler.d.ts.map