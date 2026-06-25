import {bind, BindingScope, inject, Application} from '@loopback/core';
import {ToolRegistry, ToolDescriptor} from './tool-registry';
import {McpToolMetadata, MCP_TOOL_METADATA_KEY} from '../decorators';
import {SchemaGenerator} from './schema-generator';
import {MetadataInspector} from '@loopback/core';

@bind({scope: BindingScope.SINGLETON})
export class MetadataScanner {
  constructor(
    @inject('mcp.toolRegistry')
    private toolRegistry: ToolRegistry,
    @inject('mcp.schemaGenerator')
    private schemaGenerator: SchemaGenerator,
    @inject.context()
    private app: Application,
  ) {}

  async scan(): Promise<void> {
    const controllerBindings = this.app.findByTag('controller');
    for (const binding of controllerBindings) {
      const controllerClass = binding.valueConstructor;
      if (controllerClass) {
        await this.scanControllerClass(controllerClass);
      }
    }
  }

  private async scanControllerClass(controllerClass: Function): Promise<void> {
    try {
      const proto = controllerClass.prototype;
      const methodNames = Object.getOwnPropertyNames(proto).filter(
        name => typeof proto[name] === 'function' && name !== 'constructor',
      );

      for (const methodName of methodNames) {
        const metadata = MetadataInspector.getMethodMetadata<McpToolMetadata>(
          MCP_TOOL_METADATA_KEY,
          proto,
          methodName,
        );
        if (metadata) {
          await this.registerTool(controllerClass, methodName, metadata);
        }
      }
    } catch (error) {
      console.warn(`[MCP] Skipping controller during scan:`, error);
    }
  }

  private async registerTool(
    controllerClass: Function,
    methodName: string,
    metadata: McpToolMetadata,
  ): Promise<void> {
    // Schema: use LoopBack's own spec generation (resolves $ref, always correct)
    const inputSchema = metadata.inputSchema ?? this.schemaGenerator.generateForMethod(controllerClass, methodName);

    // Handler arg mapping: read raw LoopBack parameter metadata set at class-definition time
    const proto = controllerClass.prototype;
    const allParamsMeta: Record<string, Array<{name: string; in: string} | null>> =
      Reflect.getMetadata('loopback:openapi-v3:parameters', proto) ?? {};
    const allReqBodyMeta: Record<string, Array<object | null>> =
      Reflect.getMetadata('loopback:openapi-v3:request-body', proto) ?? {};

    const methodParams = allParamsMeta[methodName] ?? [];
    const methodReqBodies = allReqBodyMeta[methodName] ?? [];
    const maxArgs = Math.max(methodParams.length, methodReqBodies.length);

    const descriptor: ToolDescriptor = {
      name: metadata.name,
      description: metadata.description,
      inputSchema,
      controller: proto,
      methodName,
      handler: async (args: Record<string, unknown>) => {
        const controller = await this.app.get(`controllers.${controllerClass.name}`);

        if (maxArgs === 0) {
          return (controller as any)[methodName](args);
        }

        const positionalArgs: unknown[] = [];
        const usedKeys = new Set<string>();

        for (let i = 0; i < maxArgs; i++) {
          const param = methodParams[i];
          const reqBody = methodReqBodies[i];

          if (param) {
            positionalArgs[i] = args[param.name];
            usedKeys.add(param.name);
          } else if (reqBody) {
            positionalArgs[i] = Object.fromEntries(
              Object.entries(args).filter(([k]) => !usedKeys.has(k)),
            );
          }
        }

        return (controller as any)[methodName](...positionalArgs);
      },
    };

    this.toolRegistry.register(descriptor);
  }
}
