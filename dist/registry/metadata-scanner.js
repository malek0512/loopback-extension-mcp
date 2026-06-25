"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetadataScanner = void 0;
const core_1 = require("@loopback/core");
const tool_registry_1 = require("./tool-registry");
const decorators_1 = require("../decorators");
const schema_generator_1 = require("./schema-generator");
const core_2 = require("@loopback/core");
let MetadataScanner = class MetadataScanner {
    constructor(toolRegistry, schemaGenerator, app) {
        this.toolRegistry = toolRegistry;
        this.schemaGenerator = schemaGenerator;
        this.app = app;
    }
    async scan() {
        const controllerBindings = this.app.findByTag('controller');
        for (const binding of controllerBindings) {
            const controllerClass = binding.valueConstructor;
            if (controllerClass) {
                await this.scanControllerClass(controllerClass);
            }
        }
    }
    async scanControllerClass(controllerClass) {
        try {
            const proto = controllerClass.prototype;
            const methodNames = Object.getOwnPropertyNames(proto).filter(name => typeof proto[name] === 'function' && name !== 'constructor');
            for (const methodName of methodNames) {
                const metadata = core_2.MetadataInspector.getMethodMetadata(decorators_1.MCP_TOOL_METADATA_KEY, proto, methodName);
                if (metadata) {
                    await this.registerTool(controllerClass, methodName, metadata);
                }
            }
        }
        catch (error) {
            console.warn(`[MCP] Skipping controller during scan:`, error);
        }
    }
    async registerTool(controllerClass, methodName, metadata) {
        // Schema: use LoopBack's own spec generation (resolves $ref, always correct)
        const inputSchema = metadata.inputSchema ?? this.schemaGenerator.generateForMethod(controllerClass, methodName);
        // Handler arg mapping: read raw LoopBack parameter metadata set at class-definition time
        const proto = controllerClass.prototype;
        const allParamsMeta = Reflect.getMetadata('loopback:openapi-v3:parameters', proto) ?? {};
        const allReqBodyMeta = Reflect.getMetadata('loopback:openapi-v3:request-body', proto) ?? {};
        const methodParams = allParamsMeta[methodName] ?? [];
        const methodReqBodies = allReqBodyMeta[methodName] ?? [];
        const maxArgs = Math.max(methodParams.length, methodReqBodies.length);
        const descriptor = {
            name: metadata.name,
            description: metadata.description,
            inputSchema,
            controller: proto,
            methodName,
            handler: async (args) => {
                const controller = await this.app.get(`controllers.${controllerClass.name}`);
                if (maxArgs === 0) {
                    return controller[methodName](args);
                }
                const positionalArgs = [];
                const usedKeys = new Set();
                for (let i = 0; i < maxArgs; i++) {
                    const param = methodParams[i];
                    const reqBody = methodReqBodies[i];
                    if (param) {
                        positionalArgs[i] = args[param.name];
                        usedKeys.add(param.name);
                    }
                    else if (reqBody) {
                        positionalArgs[i] = Object.fromEntries(Object.entries(args).filter(([k]) => !usedKeys.has(k)));
                    }
                }
                return controller[methodName](...positionalArgs);
            },
        };
        this.toolRegistry.register(descriptor);
    }
};
exports.MetadataScanner = MetadataScanner;
exports.MetadataScanner = MetadataScanner = __decorate([
    (0, core_1.bind)({ scope: core_1.BindingScope.SINGLETON }),
    __param(0, (0, core_1.inject)('mcp.toolRegistry')),
    __param(1, (0, core_1.inject)('mcp.schemaGenerator')),
    __param(2, core_1.inject.context()),
    __metadata("design:paramtypes", [tool_registry_1.ToolRegistry,
        schema_generator_1.SchemaGenerator,
        core_1.Application])
], MetadataScanner);
//# sourceMappingURL=metadata-scanner.js.map