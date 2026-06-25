import { Tool, JsonSchema } from '../protocol/types';
import { SchemaGenerator } from './schema-generator';
export interface ToolDescriptor {
    name: string;
    description?: string;
    inputSchema: JsonSchema;
    controller: Object;
    methodName: string;
    handler: Function;
}
export declare class ToolRegistry {
    private schemaGenerator;
    private tools;
    constructor(schemaGenerator: SchemaGenerator);
    register(descriptor: ToolDescriptor): void;
    unregister(name: string): boolean;
    get(name: string): ToolDescriptor | undefined;
    list(): Tool[];
    has(name: string): boolean;
    clear(): void;
    get size(): number;
}
//# sourceMappingURL=tool-registry.d.ts.map