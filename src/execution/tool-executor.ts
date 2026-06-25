import {bind, BindingScope, inject} from '@loopback/core';
import {ToolRegistry} from '../registry/tool-registry';
import {ToolCallResult, McpErrorCode} from '../protocol/types';
import {ContextManager} from './context-manager';
import {ResultFormatter} from './result-formatter';

@bind({scope: BindingScope.SINGLETON})
export class ToolExecutor {
  constructor(
    @inject('mcp.toolRegistry')
    private toolRegistry: ToolRegistry,
    @inject('mcp.contextManager')
    private contextManager: ContextManager,
    @inject('mcp.resultFormatter')
    private resultFormatter: ResultFormatter,
  ) {}

  async execute(
    toolName: string,
    args: Record<string, unknown>,
  ): Promise<ToolCallResult> {
    // Get tool descriptor
    const descriptor = this.toolRegistry.get(toolName);
    if (!descriptor) {
      throw {
        code: McpErrorCode.TOOL_NOT_FOUND,
        message: `Tool '${toolName}' not found`,
      };
    }

    try {
      // Create execution context
      const context = this.contextManager.createContext(toolName, args);

      // Execute pre-hooks (if any)
      // await this.executePreHooks(context);

      // Execute the tool
      const result = await descriptor.handler(args);

      // Execute post-hooks (if any)
      // await this.executePostHooks(context, result);

      // Format result
      const formattedResult = this.resultFormatter.format(result);

      return {
        content: formattedResult,
        isError: false,
      };
    } catch (error) {
      // Format error
      const errorContent = this.resultFormatter.formatError(error);

      return {
        content: errorContent,
        isError: true,
      };
    }
  }
}
