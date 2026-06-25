import {
  Component,
  ContextTags,
  injectable,
  CoreBindings,
  inject,
  Application,
  BindingScope,
} from '@loopback/core';
import {McpController} from './controllers/mcp.controller';
import {ToolRegistry} from './registry/tool-registry';
import {MetadataScanner} from './registry/metadata-scanner';
import {SchemaGenerator} from './registry/schema-generator';
import {JsonRpcHandler} from './protocol/json-rpc.handler';
import {MessageRouter} from './protocol/message-router';
import {ToolExecutor} from './execution/tool-executor';
import {ContextManager} from './execution/context-manager';
import {ResultFormatter} from './execution/result-formatter';
import {SseTransport} from './transport/sse.transport';

@injectable({
  tags: {[ContextTags.KEY]: 'components.McpComponent'},
})
export class McpComponent implements Component {
  controllers = [McpController];

  constructor(
    @inject(CoreBindings.APPLICATION_INSTANCE)
    private app: Application,
  ) {
    // Bind all MCP services as singletons so state (tool registry, initialized flag) persists across requests
    this.app.bind('mcp.toolRegistry').toClass(ToolRegistry).inScope(BindingScope.SINGLETON);
    this.app.bind('mcp.metadataScanner').toClass(MetadataScanner).inScope(BindingScope.SINGLETON);
    this.app.bind('mcp.schemaGenerator').toClass(SchemaGenerator).inScope(BindingScope.SINGLETON);
    this.app.bind('mcp.jsonRpcHandler').toClass(JsonRpcHandler).inScope(BindingScope.SINGLETON);
    this.app.bind('mcp.messageRouter').toClass(MessageRouter).inScope(BindingScope.SINGLETON);
    this.app.bind('mcp.toolExecutor').toClass(ToolExecutor).inScope(BindingScope.SINGLETON);
    this.app.bind('mcp.contextManager').toClass(ContextManager).inScope(BindingScope.SINGLETON);
    this.app.bind('mcp.resultFormatter').toClass(ResultFormatter).inScope(BindingScope.SINGLETON);
    this.app.bind('mcp.sseTransport').toClass(SseTransport).inScope(BindingScope.SINGLETON);

    // Scan for MCP tools after application starts
    this.app.on('started', async () => {
      // Delay scanning to ensure all controllers are fully initialized
      setTimeout(async () => {
        try {
          console.log('[MCP] Scanning for MCP tools...');
          const scanner = await this.app.get<MetadataScanner>('mcp.metadataScanner');
          await scanner.scan();
          const registry = await this.app.get<ToolRegistry>('mcp.toolRegistry');
          console.log(`[MCP] Tool scanning complete. Found ${registry.size} tools.`);
        } catch (error) {
          console.error('[MCP] Error scanning tools:', error);
        }
      }, 100);
    });
  }
}
