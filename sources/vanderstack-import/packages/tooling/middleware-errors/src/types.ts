/**
 * Type definitions for error enrichment middleware
 */

/**
 * Interface for vault-like objects that can list keys.
 * We don't import VaultSecretSource directly to avoid circular deps.
 */
export interface VaultLike {
    listKeys(): string[];
}

/**
 * Options for the withErrorEnrichment middleware
 */
export interface ErrorEnrichmentOptions {
    /** Vault provider for suggesting available keys */
    vault?: VaultLike;
    /** Enable verbose logging of error enrichment */
    verbose?: boolean;
    /** Custom error patterns to match */
    patterns?: ErrorPattern[];
}

/**
 * Custom error pattern for extensibility
 */
export interface ErrorPattern {
    /** Name of this pattern for debugging */
    name: string;
    /** Regex to match error messages */
    match: RegExp;
    /** Generate suggestions based on the error and session */
    suggest: (error: Error, session: ErrorSession) => string[];
}

/**
 * Session available during error enrichment
 */
export interface ErrorSession {
    /** The command that was executed */
    command: string;
    /** Target host/node */
    target?: string;
    /** Secrets map if available */
    secretsMap?: Map<string, string>;
    /** Vault if available */
    vault?: VaultLike;
    /** Original executor options */
    options?: Record<string, unknown>;
}
