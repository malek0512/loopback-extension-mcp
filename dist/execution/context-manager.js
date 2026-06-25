"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContextManager = void 0;
const core_1 = require("@loopback/core");
let ContextManager = class ContextManager {
    constructor() {
        this.contexts = new Map();
    }
    createContext(toolName, args, requestId) {
        const context = {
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
    getContext(requestId) {
        return this.contexts.get(requestId);
    }
    clearContext(requestId) {
        return this.contexts.delete(requestId);
    }
    clearAll() {
        this.contexts.clear();
    }
};
exports.ContextManager = ContextManager;
exports.ContextManager = ContextManager = __decorate([
    (0, core_1.bind)({ scope: core_1.BindingScope.SINGLETON })
], ContextManager);
//# sourceMappingURL=context-manager.js.map