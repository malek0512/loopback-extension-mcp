// ============================================================================
// JSON-RPC 2.0 Base Types
// ============================================================================

export interface JsonRpcRequest {
  jsonrpc: '2.0';
  id?: string | number;
  method: string;
  params?: Record<string, unknown>;
}

export interface JsonRpcResponse {
  jsonrpc: '2.0';
  id: string | number;
  result?: unknown;
  error?: JsonRpcError;
}

export interface JsonRpcError {
  code: number;
  message: string;
  data?: unknown;
}

export interface JsonRpcNotification {
  jsonrpc: '2.0';
  method: string;
  params?: Record<string, unknown>;
}

// ============================================================================
// MCP Protocol Messages
// ============================================================================

export enum McpMethod {
  // Initialization
  INITIALIZE = 'initialize',
  INITIALIZED = 'initialized',

  // Tools
  TOOLS_LIST = 'tools/list',
  TOOLS_CALL = 'tools/call',

  // Resources
  RESOURCES_LIST = 'resources/list',
  RESOURCES_READ = 'resources/read',
  RESOURCES_SUBSCRIBE = 'resources/subscribe',
  RESOURCES_UNSUBSCRIBE = 'resources/unsubscribe',

  // Prompts
  PROMPTS_LIST = 'prompts/list',
  PROMPTS_GET = 'prompts/get',

  // Logging
  LOGGING_SET_LEVEL = 'logging/setLevel',

  // Notifications
  NOTIFICATION_CANCELLED = 'notifications/cancelled',
  NOTIFICATION_PROGRESS = 'notifications/progress',
  NOTIFICATION_MESSAGE = 'notifications/message',
  NOTIFICATION_RESOURCES_UPDATED = 'notifications/resources/updated',
  NOTIFICATION_RESOURCES_LIST_CHANGED = 'notifications/resources/list_changed',
  NOTIFICATION_TOOLS_LIST_CHANGED = 'notifications/tools/list_changed',
  NOTIFICATION_PROMPTS_LIST_CHANGED = 'notifications/prompts/list_changed',
}

// ============================================================================
// Initialize
// ============================================================================

export interface InitializeRequest extends JsonRpcRequest {
  method: McpMethod.INITIALIZE;
  params: {
    protocolVersion: string;
    capabilities: ClientCapabilities;
    clientInfo: Implementation;
  };
}

export interface InitializeResult {
  protocolVersion: string;
  capabilities: ServerCapabilities;
  serverInfo: Implementation;
}

export interface Implementation {
  name: string;
  version: string;
}

export interface ClientCapabilities {
  experimental?: Record<string, unknown>;
  sampling?: Record<string, unknown>;
  roots?: {
    listChanged?: boolean;
  };
}

export interface ServerCapabilities {
  experimental?: Record<string, unknown>;
  logging?: Record<string, unknown>;
  prompts?: {
    listChanged?: boolean;
  };
  resources?: {
    subscribe?: boolean;
    listChanged?: boolean;
  };
  tools?: {
    listChanged?: boolean;
  };
}

// ============================================================================
// Tools
// ============================================================================

export interface Tool {
  name: string;
  description?: string;
  inputSchema: {
    type: 'object';
    properties?: Record<string, JsonSchema>;
    required?: string[];
    additionalProperties?: boolean;
  };
}

export interface ToolsListRequest extends JsonRpcRequest {
  method: McpMethod.TOOLS_LIST;
  params?: {
    cursor?: string;
  };
}

export interface ToolsListResult {
  tools: Tool[];
  nextCursor?: string;
}

export interface ToolCallRequest extends JsonRpcRequest {
  method: McpMethod.TOOLS_CALL;
  params: {
    name: string;
    arguments?: Record<string, unknown>;
  };
}

export interface ToolCallResult {
  content: Content[];
  isError?: boolean;
}

// ============================================================================
// Content Types
// ============================================================================

export type Content = TextContent | ImageContent | EmbeddedResource;

export interface TextContent {
  type: 'text';
  text: string;
}

export interface ImageContent {
  type: 'image';
  data: string; // base64
  mimeType: string;
}

export interface EmbeddedResource {
  type: 'resource';
  resource: ResourceContents;
}

// ============================================================================
// Resources
// ============================================================================

export interface Resource {
  uri: string;
  name: string;
  description?: string;
  mimeType?: string;
}

export interface ResourcesListRequest extends JsonRpcRequest {
  method: McpMethod.RESOURCES_LIST;
  params?: {
    cursor?: string;
  };
}

export interface ResourcesListResult {
  resources: Resource[];
  nextCursor?: string;
}

export interface ResourceReadRequest extends JsonRpcRequest {
  method: McpMethod.RESOURCES_READ;
  params: {
    uri: string;
  };
}

export interface ResourceContents {
  uri: string;
  mimeType?: string;
  text?: string;
  blob?: string; // base64
}

export interface ResourceReadResult {
  contents: ResourceContents[];
}

// ============================================================================
// Prompts
// ============================================================================

export interface Prompt {
  name: string;
  description?: string;
  arguments?: PromptArgument[];
}

export interface PromptArgument {
  name: string;
  description?: string;
  required?: boolean;
}

export interface PromptsListRequest extends JsonRpcRequest {
  method: McpMethod.PROMPTS_LIST;
  params?: {
    cursor?: string;
  };
}

export interface PromptsListResult {
  prompts: Prompt[];
  nextCursor?: string;
}

export interface PromptGetRequest extends JsonRpcRequest {
  method: McpMethod.PROMPTS_GET;
  params: {
    name: string;
    arguments?: Record<string, string>;
  };
}

export interface PromptMessage {
  role: 'user' | 'assistant';
  content: Content;
}

export interface PromptGetResult {
  description?: string;
  messages: PromptMessage[];
}

// ============================================================================
// JSON Schema
// ============================================================================

export interface JsonSchema {
  type?: string | string[];
  properties?: Record<string, JsonSchema>;
  items?: JsonSchema | JsonSchema[];
  required?: string[];
  enum?: unknown[];
  const?: unknown;
  description?: string;
  default?: unknown;
  examples?: unknown[];
  format?: string;
  pattern?: string;
  minimum?: number;
  maximum?: number;
  minLength?: number;
  maxLength?: number;
  minItems?: number;
  maxItems?: number;
  uniqueItems?: boolean;
  additionalProperties?: boolean | JsonSchema;
  [key: string]: unknown;
}

// ============================================================================
// Error Codes
// ============================================================================

export enum McpErrorCode {
  // Standard JSON-RPC errors
  PARSE_ERROR = -32700,
  INVALID_REQUEST = -32600,
  METHOD_NOT_FOUND = -32601,
  INVALID_PARAMS = -32602,
  INTERNAL_ERROR = -32603,

  // MCP-specific errors
  TOOL_NOT_FOUND = -32001,
  TOOL_EXECUTION_ERROR = -32002,
  RESOURCE_NOT_FOUND = -32003,
  RESOURCE_ACCESS_DENIED = -32004,
  PROMPT_NOT_FOUND = -32005,
  INVALID_TOOL_ARGUMENTS = -32006,
}
