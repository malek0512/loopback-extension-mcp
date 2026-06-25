import { Component, Application } from '@loopback/core';
import { McpController } from './controllers/mcp.controller';
export declare class McpComponent implements Component {
    private app;
    controllers: (typeof McpController)[];
    constructor(app: Application);
}
//# sourceMappingURL=component.d.ts.map