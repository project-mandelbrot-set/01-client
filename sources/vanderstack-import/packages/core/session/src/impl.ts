/**
 * SessionImpl - The implementation of Session
 * 
 * NOTE: This file contains the ONLY allowed type casts in the system.
 * Each cast is documented with reasoning.
 * 
 * VISITOR PATTERN (R-OPT-03):
 * Instead of hard-coding audit calls, we notify registered visitors.
 * This allows audit, metrics, logging, etc. to be opt-in.
 */

import type { Grant, Has, Gated, ResourceGrant, SecGrant, ValidatedClaim } from '@mset/grants';
import { createValidatedClaim, extractGrants } from '@mset/grants';
import {
    getTopologyPath,
    isAtLocation,
    getCapabilities,
    getSecrets,
    getPlatforms,
    getResources,
} from '@mset/grants/info';
import type { Session, Observer, DomainExtension, Service, ForkOptions } from './types.js';
import { applyStrategies } from './fork.js';
import { AgentDiagnosticError } from '@mset/agent-errors';

// =============================================================================
// ID Generation
// =============================================================================

function generateSessionId(): string {
    return `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// =============================================================================
// SessionImpl
// =============================================================================

/**
 * Implementation of the Session interface.
 * 
 * CAST DOCUMENTATION:
 * - Line ~95: `as Session<G | R>` — Type narrowing after grant validation
 * - Line ~110: `as unknown as ...` — Provider attachment with grant check
 * 
 * These casts are necessary because TypeScript cannot track the runtime
 * modification of the grants array. The type-level guarantee is that
 * invoking code can ONLY reach these casts if the grants are valid.
 */
export class SessionImpl<G extends Grant> implements Session<G> {
    private readonly _grants: Grant[];
    private readonly _visitors: Observer[];
    private readonly _extensions: DomainExtension[];
    private readonly _parentId: string | undefined;
    /** Forked child sessions for lineage tracking */
    private readonly _children: Set<SessionImpl<Grant>> = new Set();
    readonly id: string;

    constructor(
        grants: Grant[] = [],
        options?: {
            id?: string | undefined;
            visitors?: Observer[] | undefined;
            extensions?: DomainExtension[] | undefined;
            parentId?: string | undefined;
        }
    ) {
        this._grants = grants;
        this.id = options?.id ?? generateSessionId();
        this._visitors = options?.visitors ? [...options.visitors] : [];
        this._extensions = options?.extensions ? [...options.extensions] : [];
        this._parentId = options?.parentId;
    }

    get grants(): readonly Grant[] {
        return this._grants;
    }

    get visitors(): readonly Observer[] {
        return this._visitors;
    }

    get parentId(): string | undefined {
        return this._parentId;
    }

    get children(): ReadonlySet<Session<Grant>> {
        return this._children as ReadonlySet<Session<Grant>>;
    }

    registerVisitor(visitor: Observer): this {
        this._visitors.push(visitor);
        return this;
    }

    get extensions(): readonly DomainExtension[] {
        return this._extensions;
    }

    extend(extension: DomainExtension): this {
        this._extensions.push(extension);
        return this;
    }

    getExtension<T extends DomainExtension>(name: string): T | undefined {
        return this._extensions.find(e => e.name === name) as T | undefined;
    }

    /**
     * Resolve a secret value. Requires SecGrant<K> to be present.
     * @throws AgentDiagnosticError if SecGrant<K> not in session
     * @throws AgentDiagnosticError if secret not found in any provider
     */
    async getSecret<K extends string>(key: K): Promise<string> {
        // Runtime validation: ensure SecGrant<K> is in session
        if (!this.secrets.includes(key)) {
            throw new AgentDiagnosticError(`SecGrant<'${key}'> not in session`, {
                operation: 'getSecret',
                attempted: [key],
                suggestions: [
                    `Call claim(secGrant('${key}')) before using this secret`,
                    `Check that the provider requires this secret with .requires(secGrant('${key}'))`,
                ],
                session: {
                    availableSecrets: this.secrets,
                    sessionId: this.id,
                },
            });
        }

        // Notify visitors (audit trail)
        this.notifyVisitors('onSecretResolve', this.id, key);

        // Resolve via extensions
        for (const ext of this._extensions) {
            const result = await ext.onSecretResolve?.(key, this as unknown as Session<Grant>);
            if (result !== undefined && result !== null) {
                return result;
            }
        }

        throw new AgentDiagnosticError(`Secret '${key}' not found in any provider`, {
            operation: 'getSecret',
            attempted: [key],
            suggestions: [
                `Ensure a SecretsExtension is registered with session.extend()`,
                `Check that the secret exists in your vault or env`,
            ],
            session: {
                registeredExtensions: this._extensions.map(e => e.name),
                sessionId: this.id,
            },
        });
    }

    // Notify all visitors of an event
    private notifyVisitors(
        eventName: 'onClaim' | 'onFork' | 'onUse' | 'onClose' | 'onSecretResolve',
        ...args: unknown[]
    ): void {
        for (const visitor of this._visitors) {
            try {
                const handler = visitor[eventName];
                if (handler) {
                    (handler as (...a: unknown[]) => void).apply(visitor, args);
                }
            } catch {
                // Visitors should not throw, but if they do, continue
            }
        }
    }

    /**
     * Claim a grant with audit trail.
     * Primary method for earning grants.
     */
    async claim<R extends Grant>(
        grant: R,
        validator?: () => Promise<boolean>
    ): Promise<ValidatedClaim<R>> {
        // Notify visitors (audit trail)
        this.notifyVisitors('onClaim', this.id, grant);

        // If validator provided, run it
        if (validator) {
            const isValid = await validator();
            if (!isValid) {
                throw new Error(`Grant assertion failed for: ${JSON.stringify(grant)}`);
            }
        }

        // Return a validated claim that can be used with fork()
        return createValidatedClaim(grant, 'manual', this.id);
    }

    use<API>(provider: Service<API, G>): API {
        // Get provider name for audit (functions have .name property)
        const providerName = provider.name || 'AnonymousProvider';

        // Notify visitors
        this.notifyVisitors('onUse', this.id, providerName);

        // Notify extensions (R-OPT-05)
        for (const ext of this._extensions) {
            ext.beforeUse?.(providerName, this as unknown as Session<Grant>);
        }

        // Call the provider function with this session
        return provider(this);
    }

    fork<Add extends Grant, Drop extends Grant = never>(options: ForkOptions<Add, Drop>): Session<Exclude<G, Drop> | Add>;
    fork(nodeId: string): Promise<Session<G | Grant>>;
    fork<Add extends Grant, Drop extends Grant = never>(optionsOrNodeId: ForkOptions<Add, Drop> | string): Session<Exclude<G, Drop> | Add> | Promise<Session<G | Grant>> {
        if (typeof optionsOrNodeId === 'string') {
            return this.forkByNodeId(optionsOrNodeId);
        }

        const options = optionsOrNodeId;
        // Extract raw grants from validated claims
        const grantsToAdd = extractGrants(options.add as ValidatedClaim<Grant>[]);

        // Handle typed drop claims
        const dropClaims = options.drop ?? [];
        const childGrants = applyStrategies(
            this._grants,
            grantsToAdd,
            dropClaims as ValidatedClaim<Grant>[]
        );

        // Clone extensions for child session (immutability)
        // Extensions with clone() method are cloned, others are shared
        const clonedExtensions = this._extensions.map(ext => {
            const cloneable = ext as unknown as { clone?: () => DomainExtension };
            if (typeof cloneable.clone === 'function') {
                return cloneable.clone();
            }
            return ext; // Share if no clone method
        });

        const childSession = new SessionImpl<Exclude<G, Drop> | Add>(childGrants, {
            visitors: this._visitors,  // Inherit visitors (shared, not cloned)
            extensions: clonedExtensions,  // Cloned extensions for immutability
            parentId: this.id,  // Track lineage
        });

        // Notify visitors of fork
        this.notifyVisitors('onFork', this.id, childSession.id);

        // Track child for lineage (enables recursive cleanup)
        this._children.add(childSession as unknown as SessionImpl<Grant>);

        return childSession;
    }

    private async forkByNodeId(nodeId: string): Promise<Session<G | Grant>> {
        let request: { add: ValidatedClaim<Grant>[]; drop?: ValidatedClaim<Grant>[]; metadata?: Record<string, unknown> } | null = null;

        for (const ext of this._extensions) {
            const result = await ext.onForkRequest?.(nodeId, this as unknown as Session<Grant>);
            if (result) {
                request = result;
                break;
            }
        }

        if (!request) {
            throw new AgentDiagnosticError(`No extension handled fork for '${nodeId}'`, {
                operation: 'fork',
                attempted: this._extensions.map(e => e.name),
                suggestions: [
                    `Ensure a TopologyExtension is registered with session.extend()`,
                    `Verify the topology graph includes node '${nodeId}'`,
                    `Check that the node ID matches exactly (case-sensitive)`,
                    `Use listExtensions() to see available extensions`,
                ],
                session: {
                    registeredExtensions: this._extensions.map(e => e.name),
                    requestedNode: nodeId,
                    sessionId: this.id,
                },
            });
        }

        // Convert ForkRequest to ForkOptions
        const options: ForkOptions<Grant, Grant> = {
            add: request.add,
            ...(request.drop && request.drop.length > 0 ? { drop: request.drop } : {}),
            ...(request.metadata ? { metadata: request.metadata } : {}),
        };

        // CAST: We know options produces Session<G | Grant>
        return this.fork(options) as unknown as Session<G | Grant>;
    }

    // These methods are only accessible when ResourceGrant is present
    // The Gated type removes them from the interface when not applicable

    // @ts-expect-error - Gated type makes this optional based on grants
    close: Gated<G, ResourceGrant<string>, () => Promise<void>> = async () => {
        // Close children first (depth-first, prevents resource leaks)
        for (const child of this._children) {
            // Only close children that have close() (ResourceGrant)
            if (typeof child.close === 'function') {
                await child.close();
            }
        }
        this._children.clear();

        // Notify visitors
        this.notifyVisitors('onClose', this.id);
        // Resource cleanup logic would go here
    };

    // @ts-expect-error - Gated type makes this optional based on grants
    [Symbol.asyncDispose]: Gated<G, ResourceGrant<string>, () => Promise<void>> = async () => {
        await this.close();
    };

    // =========================================================================
    // Introspection Helpers
    // =========================================================================

    get topology(): readonly string[] {
        return getTopologyPath(this._grants);
    }

    isAt(location: string): boolean {
        return isAtLocation(this._grants, location);
    }

    get capabilities(): readonly string[] {
        return getCapabilities(this._grants);
    }

    get secrets(): readonly string[] {
        return getSecrets(this._grants);
    }

    get platforms(): readonly string[] {
        return getPlatforms(this._grants);
    }

    get resources(): readonly string[] {
        return getResources(this._grants);
    }

    // =========================================================================
    // Agent-First Grant Checking
    // =========================================================================

    hasCapability(name: string): boolean {
        return this.capabilities.includes(name);
    }

    hasSecret(name: string): boolean {
        return this.secrets.includes(name);
    }

    hasPlatform(name: string): boolean {
        return this.platforms.includes(name);
    }

    hasResource(name: string): boolean {
        return this.resources.includes(name);
    }

    hasAnyCapability(...names: string[]): boolean {
        return names.some(name => this.hasCapability(name));
    }

    hasAllCapabilities(...names: string[]): boolean {
        return names.every(name => this.hasCapability(name));
    }
}

