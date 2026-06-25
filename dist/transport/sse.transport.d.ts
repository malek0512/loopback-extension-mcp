import { Request, Response } from '@loopback/rest';
import { MessageRouter } from '../protocol/message-router';
export declare class SseTransport {
    private messageRouter;
    constructor(messageRouter: MessageRouter);
    handleConnection(req: Request, res: Response): Promise<void>;
    private sendEvent;
}
//# sourceMappingURL=sse.transport.d.ts.map