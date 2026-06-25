# @malek0512/loopback4-mcp

> MCP (Model Context Protocol) component for LoopBack 4 — expose your REST controllers as AI-callable tools via JSON-RPC 2.0 and SSE.

## What it does

Adds a `POST /mcp` and `GET /mcp/sse` endpoint to your LoopBack 4 application. Any controller method decorated with `@mcpTool()` is automatically discovered at startup and registered as an MCP tool, making it callable by LLMs and AI agents (Claude, GPT, etc.) through the standard Model Context Protocol.

## Install

```bash
npm install @malek0512/loopback4-mcp
```

Peer dependencies (already present in any LB4 app):
- `@loopback/core`
- `@loopback/rest`
- `@loopback/openapi-v3`

## Usage

### 1. Add `McpComponent` to your application

```typescript
// src/application.ts
import {McpComponent} from '@malek0512/loopback4-mcp';

export class MyApplication extends BootMixin(ServiceMixin(RepositoryMixin(RestApplication))) {
  constructor(options: ApplicationConfig = {}) {
    super(options);
    this.component(McpComponent); // ← one line
    // ...
  }
}
```

### 2. Decorate controller methods with `@mcpTool()`

```typescript
import {mcpTool} from '@malek0512/loopback4-mcp';

export class OrderController {
  @mcpTool({
    name: 'list_orders',
    description: 'List all orders, optionally filtered by status',
  })
  @get('/orders')
  async find(): Promise<Order[]> {
    return this.orderRepository.find();
  }

  @mcpTool({
    name: 'create_order',
    description: 'Create a new order',
  })
  @post('/orders')
  async create(@requestBody() order: Omit<Order, 'id'>): Promise<Order> {
    return this.orderRepository.create(order);
  }

  @mcpTool({
    name: 'delete_order',
    description: 'Delete an order by ID',
  })
  @del('/orders/{id}')
  async deleteById(@param.path.number('id') id: number): Promise<void> {
    return this.orderRepository.deleteById(id);
  }
}
```

### 3. Test with MCP Inspector

```bash
npm start
npx @modelcontextprotocol/inspector http://localhost:3000/mcp
```

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/mcp` | JSON-RPC 2.0 endpoint (initialize, tools/list, tools/call) |
| `GET`  | `/mcp/sse` | Server-Sent Events transport |
| `GET`  | `/mcp/health` | Health check |

## MCP Methods supported

| Method | Description |
|--------|-------------|
| `initialize` | MCP handshake |
| `tools/list` | Returns all `@mcpTool()` decorated methods with their JSON Schema |
| `tools/call` | Invokes a tool with arguments |

## How `@mcpTool()` options map to MCP

```typescript
@mcpTool({
  name: 'create_order',        // Tool name exposed to LLMs
  description: 'Create order', // Shown in tools/list
  inputSchema: {               // Optional: override auto-generated JSON Schema
    type: 'object',
    properties: { ... }
  }
})
```

The input schema is auto-generated from your LoopBack decorators (`@param.path`, `@requestBody`, etc.) — you don't need to write it manually.

## Architecture

```
POST /mcp
  → McpController
    → MessageRouter (JSON-RPC 2.0)
      → tools/list  → ToolRegistry.list()
      → tools/call  → ToolExecutor → controller method
```

At startup, `MetadataScanner` scans all controllers tagged `controller`, reads `@mcpTool()` metadata, and registers each method as a `ToolDescriptor` in `ToolRegistry`. Input schemas are generated via `getControllerSpec()` from `@loopback/openapi-v3`.

## License

MIT
