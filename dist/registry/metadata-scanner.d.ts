import { Application } from '@loopback/core';
import { ToolRegistry } from './tool-registry';
import { SchemaGenerator } from './schema-generator';
export declare class MetadataScanner {
    private toolRegistry;
    private schemaGenerator;
    private app;
    constructor(toolRegistry: ToolRegistry, schemaGenerator: SchemaGenerator, app: Application);
    scan(): Promise<void>;
    private scanControllerClass;
    private registerTool;
}
//# sourceMappingURL=metadata-scanner.d.ts.map