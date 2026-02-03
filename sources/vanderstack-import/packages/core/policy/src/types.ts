/**
 * Policy Service Types
 */

/**
 * A requirement that must be satisfied for authorization.
 */
export interface Requirement {
    type: 'secret' | 'connection' | 'capability' | string;
    key?: string;
    target?: string;
    [key: string]: unknown;
}

/**
 * Session for policy evaluation
 */
export interface PolicySession {
    /** The user or agent requesting authorization */
    principal?: string;
    /** The action being requested */
    action?: string;
    /** Additional session */
    metadata?: Record<string, unknown>;
}

/**
 * A grant that can be presented to executors
 */
export interface AuthorizationGrant {
    /** Unique token for this grant */
    token: string;
    /** Requirements that were satisfied */
    requirements: Requirement[];
    /** When this grant expires */
    expiresAt?: Date;
}

/**
 * Decision from a policy check
 */
export interface PolicyDecision {
    /** Whether the request is allowed */
    allowed: boolean;
    /** The grant to present (if allowed) */
    grant?: AuthorizationGrant;
    /** Reason for denial (if not allowed) */
    reason?: string;
}

/**
 * A policy service that can check authorization.
 */
export interface IPolicyService {
    /** Name of this policy service */
    readonly name: string;

    /**
     * Check if a set of requirements can be satisfied.
     */
    checkPolicy(
        requirements: Requirement[],
        session?: PolicySession
    ): Promise<PolicyDecision>;

    /**
     * Validate that a grant is still valid.
     */
    validateGrant(token: string): Promise<boolean>;

    /**
     * Revoke a grant (if supported).
     */
    revokeGrant(token: string): Promise<void>;
}
