/**
 * Execution Handler Registry
 *
 * A registry for execution handlers. The RealExecutor delegates hop conversion
 * to registered handlers instead of using hardcoded if/else blocks.
 */

import type { IExecutionHandler } from './handler.js';

/**
 * Registry for execution handlers.
 * Providers register their handlers here; the executor delegates to them.
 */
export class ExecutionHandlerRegistry {
    private handlers = new Map<string, IExecutionHandler>();

    /**
     * Register a handler for a specific connection method.
     * @param handler - The handler to register
     */
    register(handler: IExecutionHandler): void {
        this.handlers.set(handler.method, handler);
    }

    /**
     * Get a handler for a specific connection method.
     * @param method - The connection method
     * @returns The handler if registered, undefined otherwise
     */
    get(method: string): IExecutionHandler | undefined {
        return this.handlers.get(method);
    }

    /**
     * Check if a handler is registered for a method.
     * @param method - The connection method
     */
    has(method: string): boolean {
        return this.handlers.has(method);
    }

    /**
     * Get all registered method names.
     */
    supportedMethods(): string[] {
        return Array.from(this.handlers.keys());
    }
}

/**
 * Global handler registry singleton.
 * Handlers self-register via side-effect imports.
 */
export const handlerRegistry = new ExecutionHandlerRegistry();
