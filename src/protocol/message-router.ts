import {bind, BindingScope, inject} from '@loopback/core';
import {
  JsonRpcRequest,
  JsonRpcResponse,
  McpMethod,
  McpErrorCode,
  InitializeRequest,
  InitializeResult,
  ToolsListRequest,
  ToolsListResult,
  ToolCallRequest,
  ToolCallResult,
} from './types';
import {JsonRpcHandler} from './json-rpc.handler';
import {ToolRegistry} from '../registry/tool-registry';
import {ToolExecutor} from '../execution/tool-executor';

@bind({scope: BindingScope.SINGLETON})
export class MessageRouter {
  private initialized = false;
  private serverInfo = {
    name: 'LoopBack MCP Server',
    version: '1.0.0',
  };

  constructor(
    @inject('mcp.jsonRpcHandler')
    private jsonRpcHandler: JsonRpcHandler,
    @inject('mcp.toolRegistry')
    private toolRegistry: ToolRegistry,
    @inject('mcp.toolExecutor')
    private toolExecutor: ToolExecutor,
  ) {}

  async route(request: JsonRpcRequest): Promise<JsonRpcResponse> {
    try {
      this.jsonRpcHandler.validateRequest(request);

      // Handle initialization separately
      if (request.method === McpMethod.INITIALIZE) {
        return await this.handleInitialize(request as InitializeRequest);
      }

      // Route to appropriate handler
      switch (request.method) {
        case McpMethod.TOOLS_LIST:
          return await this.handleToolsList(request as ToolsListRequest);

        case McpMethod.TOOLS_CALL:
          return await this.handleToolCall(request as ToolCallRequest);

        default:
          return this.jsonRpcHandler.createErrorResponse(
            request.id!,
            McpErrorCode.METHOD_NOT_FOUND,
            `Method '${request.method}' not found`,
          );
      }
    } catch (error) {
      return this.handleError(request.id, error);
    }
  }

  private async handleInitialize(
    request: InitializeRequest,
  ): Promise<JsonRpcResponse> {
    const result: InitializeResult = {
      protocolVersion: '2024-11-05',
      capabilities: {
        tools: {
          listChanged: true,
        },
      },
      serverInfo: this.serverInfo,
    };

    this.initialized = true;

    return this.jsonRpcHandler.createResponse(request.id!, result);
  }

  private async handleToolsList(
    request: ToolsListRequest,
  ): Promise<JsonRpcResponse> {
    const tools = this.toolRegistry.list();

    const result: ToolsListResult = {
      tools,
    };

    return this.jsonRpcHandler.createResponse(request.id!, result);
  }

  private async handleToolCall(
    request: ToolCallRequest,
  ): Promise<JsonRpcResponse> {
    const {name, arguments: args} = request.params;

    const result = await this.toolExecutor.execute(name, args || {});

    return this.jsonRpcHandler.createResponse(request.id!, result);
  }

  private handleError(
    id: string | number | undefined,
    error: any,
  ): JsonRpcResponse {
    let code = McpErrorCode.INTERNAL_ERROR;
    let message = 'Internal server error';
    let data: unknown;

    if (error.code && typeof error.code === 'number') {
      code = error.code;
      message = error.message || message;
      data = error.data;
    } else if (error instanceof Error) {
      message = error.message;
      data = {
        stack: error.stack,
      };
    }

    return this.jsonRpcHandler.createErrorResponse(id, code, message, data);
  }
}
