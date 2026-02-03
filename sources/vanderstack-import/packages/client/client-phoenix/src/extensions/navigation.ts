/**
 * NavigationExtension - Session extension for navigation step tracking
 *
 * Owns the `steps` array that was previously in KernelState.
 * Auditable via Observer.
 *
 * @packageDocumentation
 */

import type { DomainExtension, Session } from '@mset/session';
import type { Grant } from '@mset/grants';
import type { ChainStep } from '@mset/executor';

/**
 * DomainExtension for tracking navigation steps (ssh, pct, docker, etc.)
 *
 * Previously: `KernelState.steps: readonly ChainStep[]`
 * Now: Owned by this extension on Session
 */
export class NavigationExtension implements DomainExtension {
    readonly name = 'navigation';

    private _steps: ChainStep[] = [];

    /**
     * Get the current navigation steps (immutable view)
     */
    get steps(): readonly ChainStep[] {
        return this._steps;
    }

    /**
     * Get the current host (last hop in the chain)
     */
    get currentHost(): string {
        if (this._steps.length === 0) {
            return 'local';
        }
        const lastStep = this._steps[this._steps.length - 1];
        // Get host from the step (varies by step type)
        if ('host' in lastStep) {
            return String(lastStep.host);
        }
        if ('target' in lastStep) {
            return String(lastStep.target);
        }
        return 'local';
    }

    /**
     * Add a navigation step.
     *
     * NOTE: Extensions are mutable but session forking creates new sessions.
     * This mutation is intentional for recording steps during chain building.
     */
    addStep(step: ChainStep): void {
        this._steps = [...this._steps, step];
    }

    /**
     * Create a copy of this extension for forked sessions
     */
    clone(): NavigationExtension {
        const cloned = new NavigationExtension();
        cloned._steps = [...this._steps];
        return cloned;
    }

    /**
     * Called when fork() is invoked with a string node ID.
     * NavigationExtension doesn't handle forking - TopologyExtension does.
     */
    async onForkRequest(
        _nodeId: string,
        _session: Session<Grant>
    ): Promise<null> {
        return null;
    }
}

/**
 * Get NavigationExtension from session, or undefined if not registered
 */
export function getNavigationExtension(
    session: Session<Grant>
): NavigationExtension | undefined {
    return session.getExtension<NavigationExtension>('navigation');
}

/**
 * Get current steps from session, defaulting to empty array
 */
export function getSteps(session: Session<Grant>): readonly ChainStep[] {
    return getNavigationExtension(session)?.steps ?? [];
}

/**
 * Get current host from session, defaulting to 'local'
 */
export function getCurrentHost(session: Session<Grant>): string {
    return getNavigationExtension(session)?.currentHost ?? 'local';
}
