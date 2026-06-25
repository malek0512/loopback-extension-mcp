import { Content } from '../protocol/types';
export declare class ResultFormatter {
    /**
     * Format the result of a tool execution into MCP Content format
     */
    format(result: unknown): Content[];
    /**
     * Format an error into MCP Content format
     */
    formatError(error: unknown): Content[];
    private isContentArray;
    private isContent;
    private hasContentProperty;
    private toTextContent;
}
//# sourceMappingURL=result-formatter.d.ts.map