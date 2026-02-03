/**
 * @mset/secrets - SecretResolver Interface
 * 
 * A structured interface for on-demand secret resolution with source tracking.
 */

/**
 * A resolved secret with metadata for audit.
 */
export interface ResolvedSecret {
    /** The secret value */
    value: string;
    /** Source of the secret (e.g., 'vault', 'env', 'literal') */
    source: string;
    /** When the secret was resolved */
    resolvedAt: Date;
}

/**
 * Interface for resolving secrets on-demand.
 * 
 * Unlike raw Map<string, string>, this provides:
 * - Lazy resolution (secrets fetched when needed)
 * - Source tracking (where did the secret come from?)
 * - Timestamp tracking (when was it resolved?)
 */
export interface SecretResolver {
    /**
     * Resolve a single secret by name.
     * Returns undefined if the secret is not found.
     */
    resolve(name: string): Promise<ResolvedSecret | undefined>;

    /**
     * Resolve multiple secrets at once.
     * Returns a map of name -> resolved secret (missing secrets are omitted).
     */
    resolveMany(names: string[]): Promise<Map<string, ResolvedSecret>>;

    /**
     * Check if a secret exists without retrieving it.
     */
    exists(name: string): Promise<boolean>;
}
