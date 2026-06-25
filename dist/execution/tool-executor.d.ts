import { ToolRegistry } from '../registry/tool-registry';
import { ToolCallResult } from '../protocol/types';
import { ContextManager } from './context-manager';
import { ResultFormatter } from './result-formatter';
export declare class ToolExecutor {
    private toolRegistry;
    private contextManager;
    private resultFormatter;
    constructor(toolRegistry: ToolRegistry, contextManager: ContextManager, resultFormatter: ResultFormatter);
    execute(toolName: string, args: Record<string, unknown>): Promise<ToolCallResult>;
}
//# sourceMappingURL=tool-executor.d.ts.map