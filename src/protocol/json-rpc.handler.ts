import {bind, BindingScope} from '@loopback/core';
import {
  JsonRpcRequest,
  JsonRpcResponse,
  JsonRpcError,
  McpErrorCode,
} from './types';

@bind({scope: BindingScope.SINGLETON})
export class JsonRpcHandler {
  createResponse(id: string | number, result: unknown): JsonRpcResponse {
    return {
      jsonrpc: '2.0',
      id,
      result,
    };
  }

  createErrorResponse(
    id: string | number | undefined,
    code: McpErrorCode,
    message: string,
    data?: unknown,
  ): JsonRpcResponse {
    return {
      jsonrpc: '2.0',
      id: id ?? (null as any),
      error: {
        code,
        message,
        data,
      },
    };
  }

  validateRequest(request: unknown): JsonRpcRequest {
    if (!this.isValidRequest(request)) {
      throw this.createError(
        McpErrorCode.INVALID_REQUEST,
        'Invalid JSON-RPC request',
      );
    }
    return request as JsonRpcRequest;
  }

  private isValidRequest(request: unknown): boolean {
    if (typeof request !== 'object' || request === null) {
      return false;
    }

    const req = request as any;

    return (
      req.jsonrpc === '2.0' &&
      typeof req.method === 'string' &&
      (req.id === undefined ||
        typeof req.id === 'string' ||
        typeof req.id === 'number')
    );
  }

  createError(
    code: McpErrorCode,
    message: string,
    data?: unknown,
  ): JsonRpcError {
    return {
      code,
      message,
      data,
    };
  }

  isNotification(request: JsonRpcRequest): boolean {
    return request.id === undefined;
  }
}
