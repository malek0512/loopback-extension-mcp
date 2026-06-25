"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemaGenerator = void 0;
const core_1 = require("@loopback/core");
const openapi_v3_1 = require("@loopback/openapi-v3");
let SchemaGenerator = class SchemaGenerator {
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
    generateForMethod(controllerClass, methodName) {
        const spec = (0, openapi_v3_1.getControllerSpec)(controllerClass);
        const components = spec.components?.schemas ?? {};
        const operation = this.findOperation(spec, methodName);
        if (!operation) {
            return { type: 'object', properties: {}, additionalProperties: false };
        }
        const properties = {};
        const required = [];
        const usedKeys = new Set();
        // Path parameters (required, strongly typed)
        for (const param of (operation.parameters ?? [])) {
            if (param.in !== 'path')
                continue;
            const schema = this.resolveRef(param.schema ?? { type: 'string' }, components);
            properties[param.name] = schema;
            usedKeys.add(param.name);
            required.push(param.name);
        }
        // Request body: spread its resolved properties into the top-level schema
        const bodyContent = operation.requestBody?.content?.['application/json'];
        if (bodyContent?.schema) {
            const bodySchema = this.resolveRef(bodyContent.schema, components);
            if (bodySchema.properties) {
                for (const [key, val] of Object.entries(bodySchema.properties)) {
                    if (!usedKeys.has(key)) {
                        properties[key] = this.resolveRef(val, components);
                    }
                }
                for (const r of bodySchema.required ?? []) {
                    if (!required.includes(r))
                        required.push(r);
                }
            }
        }
        return {
            type: 'object',
            properties,
            required: required.length > 0 ? required : undefined,
            additionalProperties: false,
        };
    }
    /** Resolve a $ref schema from components.schemas, or return it as-is. */
    resolveRef(schema, components) {
        if (!schema || typeof schema !== 'object')
            return schema;
        if (!schema['$ref'])
            return schema;
        const refName = schema['$ref'].split('/').pop();
        return components[refName] ?? schema;
    }
    /** Find the OpenAPI operation matching a controller method by x-operation-name. */
    findOperation(spec, methodName) {
        for (const pathItem of Object.values(spec.paths ?? {})) {
            for (const op of Object.values(pathItem)) {
                if (op && op['x-operation-name'] === methodName) {
                    return op;
                }
            }
        }
        return null;
    }
};
exports.SchemaGenerator = SchemaGenerator;
exports.SchemaGenerator = SchemaGenerator = __decorate([
    (0, core_1.bind)({ scope: core_1.BindingScope.SINGLETON })
], SchemaGenerator);
//# sourceMappingURL=schema-generator.js.map