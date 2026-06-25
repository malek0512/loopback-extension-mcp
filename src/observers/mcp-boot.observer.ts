import {inject, lifeCycleObserver, LifeCycleObserver} from '@loopback/core';
import {MetadataScanner} from '../registry/metadata-scanner';

@lifeCycleObserver('mcp')
export class McpBootObserver implements LifeCycleObserver {
  constructor(
    @inject('mcp.metadataScanner')
    private metadataScanner: MetadataScanner,
  ) {}

  async start(): Promise<void> {
    // Note: Actual scanning happens in component after 'started' event
    // This observer is kept for future lifecycle hooks if needed
  }

  async stop(): Promise<void> {
    console.log('[MCP] Shutting down MCP component');
  }
}
