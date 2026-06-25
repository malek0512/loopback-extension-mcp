import {bind, BindingScope, inject} from '@loopback/core';
import {Tool, JsonSchema} from '../protocol/types';
import {SchemaGenerator} from './schema-generator';

export interface ToolDescriptor {
  name: string;
  description?: string;
  inputSchema: JsonSchema;
  controller: Object;
  methodName: string;
  handler: Function;
}

@bind({scope: BindingScope.SINGLETON})
export class ToolRegistry {
  private tools = new Map<string, ToolDescriptor>();

  constructor(
    @inject('mcp.schemaGenerator')
    private schemaGenerator: SchemaGenerator,
  ) {}

  register(descriptor: ToolDescriptor): void {
    if (this.tools.has(descriptor.name)) {
      throw new Error(`Tool '${descriptor.name}' is already registered`);
    }
    this.tools.set(descriptor.name, descriptor);
  }

  unregister(name: string): boolean {
    return this.tools.delete(name);
  }

  get(name: string): ToolDescriptor | undefined {
    return this.tools.get(name);
  }

  list(): Tool[] {
    return Array.from(this.tools.values()).map(descriptor => ({
      name: descriptor.name,
      description: descriptor.description,
      inputSchema: descriptor.inputSchema as any,
    }));
  }

  has(name: string): boolean {
    return this.tools.has(name);
  }

  clear(): void {
    this.tools.clear();
  }

  get size(): number {
    return this.tools.size;
  }
}
