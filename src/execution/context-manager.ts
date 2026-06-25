import {bind, BindingScope} from '@loopback/core';

export interface ExecutionContext {
  toolName: string;
  arguments: Record<string, unknown>;
  timestamp: number;
  requestId?: string;
}

@bind({scope: BindingScope.SINGLETON})
export class ContextManager {
  private contexts = new Map<string, ExecutionContext>();

  createContext(
    toolName: string,
    args: Record<string, unknown>,
    requestId?: string,
  ): ExecutionContext {
    const context: ExecutionContext = {
      toolName,
      arguments: args,
      timestamp: Date.now(),
      requestId,
    };

    if (requestId) {
      this.contexts.set(requestId, context);
    }

    return context;
  }

  getContext(requestId: string): ExecutionContext | undefined {
    return this.contexts.get(requestId);
  }

  clearContext(requestId: string): boolean {
    return this.contexts.delete(requestId);
  }

  clearAll(): void {
    this.contexts.clear();
  }
}
