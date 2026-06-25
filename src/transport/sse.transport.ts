import {bind, BindingScope, inject} from '@loopback/core';
import {Request, Response} from '@loopback/rest';
import {MessageRouter} from '../protocol/message-router';
import {JsonRpcRequest} from '../protocol/types';

@bind({scope: BindingScope.SINGLETON})
export class SseTransport {
  constructor(
    @inject('mcp.messageRouter')
    private messageRouter: MessageRouter,
  ) {}

  async handleConnection(req: Request, res: Response): Promise<void> {
    // Set SSE headers
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('Access-Control-Allow-Origin', '*');

    // Send initial connection event
    this.sendEvent(res, 'connected', {message: 'MCP Server connected'});

    // Handle incoming messages
    req.on('data', async (chunk: Buffer) => {
      try {
        const message = JSON.parse(chunk.toString()) as JsonRpcRequest;
        const response = await this.messageRouter.route(message);
        this.sendEvent(res, 'message', response);
      } catch (error) {
        this.sendEvent(res, 'error', {
          message: 'Failed to process message',
          error: error instanceof Error ? error.message : String(error),
        });
      }
    });

    // Handle connection close
    req.on('close', () => {
      console.log('SSE connection closed');
    });

    // Keep connection alive
    const keepAliveInterval = setInterval(() => {
      this.sendEvent(res, 'ping', {timestamp: Date.now()});
    }, 30000);

    req.on('close', () => {
      clearInterval(keepAliveInterval);
    });
  }

  private sendEvent(res: Response, event: string, data: unknown): void {
    res.write(`event: ${event}\n`);
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  }
}
