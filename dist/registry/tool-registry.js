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
exports.ToolRegistry = void 0;
const core_1 = require("@loopback/core");
const schema_generator_1 = require("./schema-generator");
let ToolRegistry = class ToolRegistry {
    constructor(schemaGenerator) {
        this.schemaGenerator = schemaGenerator;
        this.tools = new Map();
    }
    register(descriptor) {
        if (this.tools.has(descriptor.name)) {
            throw new Error(`Tool '${descriptor.name}' is already registered`);
        }
        this.tools.set(descriptor.name, descriptor);
    }
    unregister(name) {
        return this.tools.delete(name);
    }
    get(name) {
        return this.tools.get(name);
    }
    list() {
        return Array.from(this.tools.values()).map(descriptor => ({
            name: descriptor.name,
            description: descriptor.description,
            inputSchema: descriptor.inputSchema,
        }));
    }
    has(name) {
        return this.tools.has(name);
    }
    clear() {
        this.tools.clear();
    }
    get size() {
        return this.tools.size;
    }
};
exports.ToolRegistry = ToolRegistry;
exports.ToolRegistry = ToolRegistry = __decorate([
    (0, core_1.bind)({ scope: core_1.BindingScope.SINGLETON }),
    __param(0, (0, core_1.inject)('mcp.schemaGenerator')),
    __metadata("design:paramtypes", [schema_generator_1.SchemaGenerator])
], ToolRegistry);
//# sourceMappingURL=tool-registry.js.map