import {inject} from '@loopback/core';
import {
  post,
  get,
  Request,
  Response,
  RestBindings,
  requestBody,
} from '@loopback/rest';
import {MessageRouter} from '../protocol/message-router';
import {SseTransport} from '../transport/sse.transport';
import {JsonRpcRequest} from '../protocol/types';

export class McpController {
  constructor(
    @inject('mcp.messageRouter')
    private messageRouter: MessageRouter,
    @inject('mcp.sseTransport')
    private sseTransport: SseTransport,
  ) {}

  @post('/mcp')
  async handleMessage(@requestBody() request: JsonRpcRequest): Promise<unknown> {
    return this.messageRouter.route(request);
  }

  @get('/mcp/sse')
  async handleSse(
    @inject(RestBindings.Http.REQUEST) req: Request,
    @inject(RestBindings.Http.RESPONSE) res: Response,
  ): Promise<void> {
    return this.sseTransport.handleConnection(req, res);
  }

  @get('/mcp/health')
  async health(): Promise<{status: string; timestamp: number}> {
    return {
      status: 'ok',
      timestamp: Date.now(),
    };
  }
}
