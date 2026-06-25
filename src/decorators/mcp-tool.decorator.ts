import {MetadataInspector, MethodDecoratorFactory} from '@loopback/core';
import {JsonSchema} from '../protocol/types';

export const MCP_TOOL_METADATA_KEY = 'mcp:tool';

export interface McpToolMetadata {
  name: string;
  description?: string;
  inputSchema?: JsonSchema;
  preHook?: {
    binding?: string;
    function?: Function;
  };
  postHook?: {
    binding?: string;
    function?: Function;
  };
}

export function mcpTool(metadata: McpToolMetadata): MethodDecorator {
  return MethodDecoratorFactory.createDecorator<McpToolMetadata>(
    MCP_TOOL_METADATA_KEY,
    metadata,
    {decoratorName: '@mcpTool'},
  );
}

export namespace McpToolMetadata {
  export function getMetadata(
    target: Object,
    methodName: string,
  ): McpToolMetadata | undefined {
    return MetadataInspector.getMethodMetadata<McpToolMetadata>(
      MCP_TOOL_METADATA_KEY,
      target,
      methodName,
    );
  }

  export function getAllMetadata(target: Object): Map<string, McpToolMetadata> {
    const metadata = new Map<string, McpToolMetadata>();
    const proto = Object.getPrototypeOf(target);

    const methodNames = Object.getOwnPropertyNames(proto).filter(
      name => typeof proto[name] === 'function' && name !== 'constructor',
    );

    for (const methodName of methodNames) {
      const toolMetadata = getMetadata(target, methodName);
      if (toolMetadata) {
        metadata.set(methodName, toolMetadata);
      }
    }

    return metadata;
  }
}
