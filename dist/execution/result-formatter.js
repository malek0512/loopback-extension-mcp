"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResultFormatter = void 0;
const core_1 = require("@loopback/core");
let ResultFormatter = class ResultFormatter {
    /**
     * Format the result of a tool execution into MCP Content format
     */
    format(result) {
        // If result already has content array, use it
        if (this.isContentArray(result)) {
            return result;
        }
        // If result has a content property, use it
        if (this.hasContentProperty(result)) {
            return result.content;
        }
        // Convert result to text content
        return this.toTextContent(result);
    }
    /**
     * Format an error into MCP Content format
     */
    formatError(error) {
        let message = 'Unknown error occurred';
        let details;
        if (error instanceof Error) {
            message = error.message;
            details = error.stack;
        }
        else if (typeof error === 'string') {
            message = error;
        }
        else if (error && typeof error === 'object') {
            message = error.message || JSON.stringify(error);
        }
        const content = [
            {
                type: 'text',
                text: `Error: ${message}`,
            },
        ];
        if (details) {
            content.push({
                type: 'text',
                text: `Details:\n${details}`,
            });
        }
        return content;
    }
    isContentArray(result) {
        return (Array.isArray(result) &&
            result.length > 0 &&
            result.every(item => this.isContent(item)));
    }
    isContent(item) {
        if (!item || typeof item !== 'object')
            return false;
        const content = item;
        return (content.type === 'text' ||
            content.type === 'image' ||
            content.type === 'resource');
    }
    hasContentProperty(result) {
        return (result !== null &&
            typeof result === 'object' &&
            'content' in result &&
            Array.isArray(result.content));
    }
    toTextContent(result) {
        let text;
        if (result === null || result === undefined) {
            text = 'Operation completed successfully';
        }
        else if (typeof result === 'string') {
            text = result;
        }
        else if (typeof result === 'object') {
            text = JSON.stringify(result, null, 2);
        }
        else {
            text = String(result);
        }
        return [
            {
                type: 'text',
                text,
            },
        ];
    }
};
exports.ResultFormatter = ResultFormatter;
exports.ResultFormatter = ResultFormatter = __decorate([
    (0, core_1.bind)({ scope: core_1.BindingScope.SINGLETON })
], ResultFormatter);
//# sourceMappingURL=result-formatter.js.map