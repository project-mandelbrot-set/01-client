/**
 * Pure Kernel - The Absolute Foundation
 * 
 * This is THE minimal kernel. It has exactly ONE method: use().
 * 
 * The kernel accepts two types of providers:
 * 
 * - **Plugin**: Adds API methods (for infrastructure integrations)
 *   Contributors implement `attach()` which returns an API object.
 * 
 * - **ChainProjection**: Transforms the kernel's capabilities (for core evolution)
 *   Core team implements `project()` which returns a new kernel type.
 * 
 * The `use()` method handles both automatically - consumers don't need to choose.
 * 
 * @module
 */

// =============================================================================
// Provider Interfaces - The Two-Tier System
// =============================================================================

/**
 * Plugin - adds API methods to the kernel.
 * 
 * This is the **primary interface for contributors** building infrastructure
 * integrations (SSH, Docker, Kubernetes, etc).
 * 
 * The `attach()` method receives the kernel and returns an API object.
 * The API is automatically merged onto the kernel.
 * 
 * @template K - The kernel type this provider attaches to
 * @template API - The API methods this provider adds
 * 
 * @example
 * const ExecProvider: Plugin<SealedKernel, ExecAPI> = {
 *     name: 'Exec',
 *     attach: (kernel) => ({
 *         exec: (cmd) => runCommand(cmd),
 *         execScript: (script) => runScript(script),
 *     }),
 * };
 */
export interface Plugin<K, API> {
    /**
     * Provider name for debugging and audit trails.
     */
    readonly name: string;

    /**
     * Attach this provider to the kernel and return the API.
     * The API object will be merged onto the kernel.
     */
    attach(kernel: K): API;
}

/**
 * ChainProjection - transforms the kernel's capabilities.
 * 
 * This is the interface for **core team** building kernel evolution
 * (adding grants, strategies, session, etc).
 * 
 * The `project()` method receives the kernel and returns a NEW kernel type
 * with enhanced capabilities.
 * 
 * @template InputKernel - The kernel type before project
 * @template OutputKernel - The kernel type after project
 * 
 * @example
 * const StrategyUpgrade: ChainProjection<MergingKernel, StrategicKernel> = {
 *     name: 'Strategy',
 *     project: (kernel) => createStrategicKernel(kernel),
 * };
 */
export interface ChainProjection<InputKernel, OutputKernel> {
    /**
     * Provider name for debugging and audit trails.
     */
    readonly name: string;

    /**
     * Project the kernel to a new type with enhanced capabilities.
     * Returns a completely new kernel instance.
     */
    project(kernel: InputKernel): OutputKernel;
}

/**
 * AnyPlugin - union type for use() overloads.
 * The system automatically detects which type based on method presence.
 */
export type AnyPlugin<K, O> = Plugin<K, O> | ChainProjection<K, O>;

/**
 * Type guard to check if a provider is an ChainProjection.
 */
export function isChainProjection<K, O>(
    provider: AnyPlugin<K, O>
): provider is ChainProjection<K, O> {
    return 'project' in provider && typeof (provider as any).project === 'function';
}

/**
 * Type guard to check if a provider is a Plugin.
 */
export function isFeaturePlugin<K, O>(
    provider: AnyPlugin<K, O>
): provider is Plugin<K, O> {
    return 'attach' in provider && typeof (provider as any).attach === 'function';
}

// =============================================================================
// Kernel Metadata
// =============================================================================

/**
 * Metadata tracking the kernel's transformation history.
 * 
 * This enables:
 * - Audit trails of which providers were attached
 * - Memoization of attached APIs
 * - Lineage tracking through upgrades
 */
export interface KernelMeta {
    /** Ordered list of plugin names that have been attached */
    readonly providers: readonly string[];

    /** Map of plugin name → attached output (for memoization) */
    readonly attachments: ReadonlyMap<string, unknown>;

    /** Parent kernel meta (for lineage tracking) */
    readonly parent?: KernelMeta;

    /** Unique identifier for this kernel instance */
    readonly id: string;
}

/**
 * Create initial kernel metadata.
 */
function createInitialMeta(): KernelMeta {
    return {
        providers: [],
        attachments: new Map(),
        parent: undefined,
        id: generateKernelId(),
    };
}

/**
 * Extend kernel metadata with a new provider attachment.
 */
function extendMeta(meta: KernelMeta, providerName: string, output: unknown): KernelMeta {
    const newAttachments = new Map(meta.attachments);
    newAttachments.set(providerName, output);

    return {
        providers: [...meta.providers, providerName],
        attachments: newAttachments,
        parent: meta,
        id: generateKernelId(),
    };
}

let kernelIdCounter = 0;
function generateKernelId(): string {
    return `kernel-${++kernelIdCounter}`;
}

// =============================================================================
// SealedKernel Class
// =============================================================================

/**
 * The Pure Kernel - the absolute foundation of the chain system.
 * 
 * It has exactly ONE method: use().
 * 
 * use() accepts both FeatureProviders and UpgradeProviders:
 * - Plugin.attach() → API merged onto kernel
 * - ChainProjection.project() → kernel transformed to new type
 * 
 * @example
 * // Feature plugin usage
 * const withExec = kernel.use(ExecProvider);
 * // Type: SealedKernel & ExecAPI
 * 
 * @example
 * // Upgrade provider usage
 * const strategic = kernel.use(StrategyUpgrade);
 * // Type: StrategicKernel
 */
export class SealedKernel {
    /**
     * Metadata tracking transformation history.
     * @internal
     */
    __meta: KernelMeta;

    /**
     * Mutable cache for provider attachments (enables memoization).
     * @internal
     */
    private _attachmentCache = new Map<string, unknown>();

    constructor(meta?: KernelMeta) {
        this.__meta = meta ?? createInitialMeta();
    }

    // =========================================================================
    // use() - The Single Entry Point
    // =========================================================================

    /**
     * Use a Plugin to add API methods.
     * Returns kernel with API merged on.
     */
    use<API>(provider: Plugin<this, API>): this & API {
        // Feature path - API merges onto kernel
        return this._apply(provider) as this & API;
    }

    /**
     * Evolve the kernel using an ChainProjection.
     * Returns the new kernel type.
     */
    evolve<Out>(provider: ChainProjection<this, Out>): Out {
        // Upgrade path - kernel transforms
        return this._apply(provider) as Out;
    }

    /**
     * Internal application logic.
     */
    private _apply<O>(provider: Plugin<this, O> | ChainProjection<this, O>): O | (this & O) {
        // Check for memoized attachment
        const existing = this._attachmentCache.get(provider.name);
        if (existing !== undefined) {
            return existing as O;
        }

        let output: O | (this & O);

        if (isChainProjection(provider)) {
            // Upgrade path - kernel transforms
            output = provider.project(this);

            // Propagate meta to new kernel
            if (typeof output === 'object' && output !== null) {
                // Use Object.defineProperty for type-safe property assignment on generic output
                Object.defineProperty(output, '__meta', {
                    value: extendMeta(this.__meta, provider.name, output),
                    writable: true,
                    enumerable: true,
                    configurable: true,
                });
            }
        } else {
            // Feature path - API merges onto kernel
            const api = (provider as Plugin<this, O>).attach(this);
            output = Object.assign(Object.create(this), api) as this & O;
        }

        // Memoize the attachment
        this._attachmentCache.set(provider.name, output);

        // Update meta with plugin name in history
        this.__meta = extendMeta(this.__meta, provider.name, output);

        return output;
    }

    /**
     * Check if a plugin has been attached.
     */
    hasService(name: string): boolean {
        return this.__meta.providers.includes(name);
    }

    /**
     * Get the transformation history.
     */
    getHistory(): readonly string[] {
        return this.__meta.providers;
    }
}

// =============================================================================
// Identity Provider (for testing monad laws)
// =============================================================================

/**
 * Identity provider - returns the kernel unchanged.
 * Used for testing monad right-identity law.
 * 
 * This is an ChainProjection that returns the same kernel.
 */
export const IdentityPlugin: ChainProjection<SealedKernel, SealedKernel> = {
    name: 'Identity',
    project(kernel: SealedKernel): SealedKernel {
        return kernel;
    }
};
