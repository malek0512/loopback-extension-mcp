import { LifeCycleObserver } from '@loopback/core';
import { MetadataScanner } from '../registry/metadata-scanner';
export declare class McpBootObserver implements LifeCycleObserver {
    private metadataScanner;
    constructor(metadataScanner: MetadataScanner);
    start(): Promise<void>;
    stop(): Promise<void>;
}
//# sourceMappingURL=mcp-boot.observer.d.ts.map