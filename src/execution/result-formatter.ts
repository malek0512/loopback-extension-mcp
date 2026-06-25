import {bind, BindingScope} from '@loopback/core';
import {Content, TextContent} from '../protocol/types';

@bind({scope: BindingScope.SINGLETON})
export class ResultFormatter {
  /**
   * Format the result of a tool execution into MCP Content format
   */
  format(result: unknown): Content[] {
    // If result already has content array, use it
    if (this.isContentArray(result)) {
      return result as Content[];
    }

    // If result has a content property, use it
    if (this.hasContentProperty(result)) {
      return (result as any).content;
    }

    // Convert result to text content
    return this.toTextContent(result);
  }

  /**
   * Format an error into MCP Content format
   */
  formatError(error: unknown): Content[] {
    let message = 'Unknown error occurred';
    let details: string | undefined;

    if (error instanceof Error) {
      message = error.message;
      details = error.stack;
    } else if (typeof error === 'string') {
      message = error;
    } else if (error && typeof error === 'object') {
      message = (error as any).message || JSON.stringify(error);
    }

    const content: TextContent[] = [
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

  private isContentArray(result: unknown): boolean {
    return (
      Array.isArray(result) &&
      result.length > 0 &&
      result.every(item => this.isContent(item))
    );
  }

  private isContent(item: unknown): boolean {
    if (!item || typeof item !== 'object') return false;
    const content = item as any;
    return (
      content.type === 'text' ||
      content.type === 'image' ||
      content.type === 'resource'
    );
  }

  private hasContentProperty(result: unknown): boolean {
    return (
      result !== null &&
      typeof result === 'object' &&
      'content' in result &&
      Array.isArray((result as any).content)
    );
  }

  private toTextContent(result: unknown): Content[] {
    let text: string;

    if (result === null || result === undefined) {
      text = 'Operation completed successfully';
    } else if (typeof result === 'string') {
      text = result;
    } else if (typeof result === 'object') {
      text = JSON.stringify(result, null, 2);
    } else {
      text = String(result);
    }

    return [
      {
        type: 'text',
        text,
      },
    ];
  }
}
