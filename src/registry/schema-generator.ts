import {bind, BindingScope} from '@loopback/core';
import {getControllerSpec} from '@loopback/openapi-v3';
import {JsonSchema} from '../protocol/types';

@bind({scope: BindingScope.SINGLETON})
export class SchemaGenerator {
  /**
   * Build the MCP inputSchema for a controller method using LoopBack's
   * own getControllerSpec(), so $ref resolution and parameter ordering
   * are always correct regardless of decorator evaluation timing.
   *
   * Path params become required top-level properties.
   * Request body properties are spread into the top-level object.
   * Optional query params (filter, where…) are omitted — MCP tools
   * accept them as part of the body object when passed.
   */
  generateForMethod(controllerClass: Function, methodName: string): JsonSchema {
    const spec = getControllerSpec(controllerClass as any);
    const components: Record<string, any> = spec.components?.schemas ?? {};

    const operation = this.findOperation(spec, methodName);
    if (!operation) {
      return {type: 'object', properties: {}, additionalProperties: false};
    }

    const properties: Record<string, JsonSchema> = {};
    const required: string[] = [];
    const usedKeys = new Set<string>();

    // Path parameters (required, strongly typed)
    for (const param of (operation.parameters ?? []) as any[]) {
      if (param.in !== 'path') continue;
      const schema = this.resolveRef(param.schema ?? {type: 'string'}, components);
      properties[param.name] = schema;
      usedKeys.add(param.name);
      required.push(param.name);
    }

    // Request body: spread its resolved properties into the top-level schema
    const bodyContent = operation.requestBody?.content?.['application/json'];
    if (bodyContent?.schema) {
      const bodySchema = this.resolveRef(bodyContent.schema, components);
      if (bodySchema.properties) {
        for (const [key, val] of Object.entries(bodySchema.properties)) {
          if (!usedKeys.has(key)) {
            properties[key] = this.resolveRef(val as any, components);
          }
        }
        for (const r of bodySchema.required ?? []) {
          if (!required.includes(r)) required.push(r);
        }
      }
    }

    return {
      type: 'object',
      properties,
      required: required.length > 0 ? required : undefined,
      additionalProperties: false,
    };
  }

  /** Resolve a $ref schema from components.schemas, or return it as-is. */
  private resolveRef(schema: any, components: Record<string, any>): any {
    if (!schema || typeof schema !== 'object') return schema;
    if (!schema['$ref']) return schema;
    const refName = (schema['$ref'] as string).split('/').pop()!;
    return components[refName] ?? schema;
  }

  /** Find the OpenAPI operation matching a controller method by x-operation-name. */
  private findOperation(spec: any, methodName: string): any {
    for (const pathItem of Object.values(spec.paths ?? {})) {
      for (const op of Object.values(pathItem as object)) {
        if (op && (op as any)['x-operation-name'] === methodName) {
          return op;
        }
      }
    }
    return null;
  }
}
