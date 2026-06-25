import { JsonSchema } from '../protocol/types';
export declare class SchemaGenerator {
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
    generateForMethod(controllerClass: Function, methodName: string): JsonSchema;
    /** Resolve a $ref schema from components.schemas, or return it as-is. */
    private resolveRef;
    /** Find the OpenAPI operation matching a controller method by x-operation-name. */
    private findOperation;
}
//# sourceMappingURL=schema-generator.d.ts.map