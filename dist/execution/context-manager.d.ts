export interface ExecutionContext {
    toolName: string;
    arguments: Record<string, unknown>;
    timestamp: number;
    requestId?: string;
}
export declare class ContextManager {
    private contexts;
    createContext(toolName: string, args: Record<string, unknown>, requestId?: string): ExecutionContext;
    getContext(requestId: string): ExecutionContext | undefined;
    clearContext(requestId: string): boolean;
    clearAll(): void;
}
//# sourceMappingURL=context-manager.d.ts.map