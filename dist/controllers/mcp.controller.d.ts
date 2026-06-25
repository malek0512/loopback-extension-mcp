import { Request, Response } from '@loopback/rest';
import { MessageRouter } from '../protocol/message-router';
import { SseTransport } from '../transport/sse.transport';
import { JsonRpcRequest } from '../protocol/types';
export declare class McpController {
    private messageRouter;
    private sseTransport;
    constructor(messageRouter: MessageRouter, sseTransport: SseTransport);
    handleMessage(request: JsonRpcRequest): Promise<unknown>;
    handleSse(req: Request, res: Response): Promise<void>;
    health(): Promise<{
        status: string;
        timestamp: number;
    }>;
}
//# sourceMappingURL=mcp.controller.d.ts.map