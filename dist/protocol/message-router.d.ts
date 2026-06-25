import { JsonRpcRequest, JsonRpcResponse } from './types';
import { JsonRpcHandler } from './json-rpc.handler';
import { ToolRegistry } from '../registry/tool-registry';
import { ToolExecutor } from '../execution/tool-executor';
export declare class MessageRouter {
    private jsonRpcHandler;
    private toolRegistry;
    private toolExecutor;
    private initialized;
    private serverInfo;
    constructor(jsonRpcHandler: JsonRpcHandler, toolRegistry: ToolRegistry, toolExecutor: ToolExecutor);
    route(request: JsonRpcRequest): Promise<JsonRpcResponse>;
    private handleInitialize;
    private handleToolsList;
    private handleToolCall;
    private handleError;
}
//# sourceMappingURL=message-router.d.ts.map