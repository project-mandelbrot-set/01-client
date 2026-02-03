/**
 * ProdCommandMiddleware - Block dangerous commands on production hosts
 * 
 * Intercepts execution and blocks commands that are not on the safe list
 * when targeting production hosts.
 */

import type { IExecutor, ExecutorResult, ExecutorOptions } from '../../types.js';

/**
 * Commands that are considered safe (read-only).
 * These bypass production protection.
 */
const SAFE_COMMAND_PATTERNS = [
    /^ls\b/,
    /^cat\b/,
    /^head\b/,
    /^tail\b/,
    /^grep\b/,
    /^find\b/,
    /^stat\b/,
    /^file\b/,
    /^wc\b/,
    /^du\b/,
    /^df\b/,
    /^hostname$/,
    /^uname\b/,
    /^whoami$/,
    /^id$/,
    /^pwd$/,
    /^echo\b/,
    /^docker\s+(ps|images|inspect|logs|stats)/,
    /^docker\s+compose\s+(ps|config|images)/,
    /^pct\s+(list|status|config)/,
    /^tailscale\s+status/,
    /^systemctl\s+status/,
    /^rc-status/,
    /^apk\s+info/,
    /^dpkg\s+-[ls]/,
    /^apt\s+list/,
];

/**
 * Check if a command is considered safe (read-only).
 */
export function isSafeCommand(command: string): boolean {
    return SAFE_COMMAND_PATTERNS.some(pattern => pattern.test(command.trim()));
}

/**
 * Check if a host is a production host.
 * Override this by providing a custom function.
 */
export type IsProductionHost = (host: string) => boolean;

const defaultIsProductionHost: IsProductionHost = (host: string) => {
    // Default: hosts containing 'prod' are production
    return host.toLowerCase().includes('prod');
};

/**
 * Error thrown when a dangerous command is blocked
 */
export class ProductionProtectionError extends Error {
    constructor(
        public readonly command: string,
        public readonly host: string
    ) {
        super(`🛑 BLOCKED: Dangerous command on production host.\n` +
            `Command: ${command}\n` +
            `Host: ${host}\n` +
            `To override, use { force: true } in options.`);
        this.name = 'ProductionProtectionError';
    }
}

/**
 * Options for production command middleware
 */
export interface ProdCommandMiddlewareOptions {
    /** Custom function to determine if a host is production */
    isProduction?: IsProductionHost;
    /** Enable verbose logging */
    verbose?: boolean;
}

/**
 * Creates a middleware that blocks dangerous commands on production hosts.
 * 
 * @example
 * ```typescript
 * const executor = withProdCommands(realExecutor);
 * // Dangerous commands like 'rm' will be blocked on prod hosts
 * ```
 */
export function withProdCommands(
    delegate: IExecutor,
    options: ProdCommandMiddlewareOptions = {}
): IExecutor {
    const isProduction = options.isProduction || defaultIsProductionHost;

    return {
        requiredGrant: delegate.requiredGrant,
        priority: delegate.priority,

        async execute(command: string, execOptions?: ExecutorOptions): Promise<ExecutorResult> {
            // Skip if explicitly forced
            if (execOptions?.force) {
                return delegate.execute(command, execOptions);
            }

            // Skip if marked as safe
            if (execOptions?.safe) {
                return delegate.execute(command, execOptions);
            }

            // Skip if command is inherently safe
            if (isSafeCommand(command)) {
                return delegate.execute(command, execOptions);
            }

            // Allow if environment variable is set
            if (process.env.ALLOW_PROD_WRITES === '1') {
                return delegate.execute(command, execOptions);
            }

            // Check if target is production
            const target = execOptions?.target;
            if (target && isProduction(target)) {
                throw new ProductionProtectionError(command, target);
            }

            return delegate.execute(command, execOptions);
        }
    };
}
