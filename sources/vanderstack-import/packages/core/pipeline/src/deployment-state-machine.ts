/**
 * DeploymentStateMachine - Structured deployments with checkpointing and rollback
 * 
 * Provides a state machine for managing complex multi-step deployments.
 * Features:
 * - Named steps with execute/rollback/verify functions
 * - Automatic rollback on failure
 * - Checkpointing between steps
 * - Event-driven progress tracking
 * - Timeout per step
 * 
 * @example
 * ```typescript
 * import { DeploymentStateMachine } from '@mset/pipeline';
 * 
 * const deployment = new DeploymentStateMachine({
 *     steps: [
 *         { name: 'upload-config', execute: async (session) => { ... } },
 *         { name: 'restart-service', execute: async (session) => { ... }, rollback: async (session) => { ... } },
 *         { name: 'health-check', verify: async (session) => true },
 *     ],
 *     options: { autoRollback: true }
 * });
 * 
 * deployment.on('step-complete', (step) => console.log(`✅ ${step}`));
 * deployment.on('rolling-back', (step) => console.log(`⏪ Rolling back ${step}`));
 * 
 * const result = await deployment.run();
 * console.log(result.success ? '🎉 Deployed!' : `❌ Failed: ${result.error}`);
 * ```
 */

import { EventEmitter } from 'events';

// =============================================================================
// Types
// =============================================================================

/**
 * Possible states in the deployment lifecycle.
 */
export type DeploymentState =
    | 'idle'
    | 'preflight'
    | 'deploying'
    | 'verifying'
    | 'rolling-back'
    | 'complete'
    | 'failed';

/**
 * Session passed to step functions.
 */
export interface DeploymentSession {
    /** Arbitrary data passed between steps */
    data: Record<string, unknown>;
    /** Previous checkpoints for rollback */
    checkpoints: string[];
    /** Current step index */
    currentStep: number;
    /** Start time */
    startTime: number;
    /** Total number of steps */
    totalSteps: number;
}

/**
 * A single deployment step.
 */
export interface DeploymentStep {
    /** Step name for logging and tracking */
    name: string;

    /** Execute this step. Throw to indicate failure. */
    execute: (session: DeploymentSession) => Promise<void>;

    /** Optional: Rollback this step on failure. */
    rollback?: (session: DeploymentSession) => Promise<void>;

    /** Optional: Verify this step succeeded. Return false to trigger rollback. */
    verify?: (session: DeploymentSession) => Promise<boolean>;
}

/**
 * Options for deployment execution.
 */
export interface DeploymentOptions {
    /** Whether to auto-rollback on failure (default: true) */
    autoRollback?: boolean;
    /** Timeout per step in ms (default: 300000 = 5 min) */
    stepTimeoutMs?: number;
    /** Whether to pause between steps for inspection */
    pauseBetweenSteps?: boolean;
    /** Initial session data */
    initialData?: Record<string, unknown>;
}

/**
 * Result of deployment execution.
 */
export interface DeploymentResult {
    /** Whether deployment succeeded */
    success: boolean;
    /** Final state */
    state: DeploymentState;
    /** Error if failed */
    error?: Error;
    /** Total duration in milliseconds */
    durationMs: number;
    /** Number of steps completed */
    stepsCompleted: number;
    /** Whether rollback was performed */
    rollbackPerformed: boolean;
    /** Steps that were rolled back */
    rolledBackSteps: string[];
    /** Final session data */
    data: Record<string, unknown>;
}

/**
 * Events emitted by the state machine.
 */
export interface DeploymentEvents {
    'state-change': (from: DeploymentState, to: DeploymentState) => void;
    'step-start': (step: string, index: number) => void;
    'step-complete': (step: string, index: number, durationMs: number) => void;
    'step-failed': (step: string, index: number, error: Error) => void;
    'rolling-back': (step: string, index: number) => void;
    'rollback-complete': (step: string, index: number) => void;
    'rollback-failed': (step: string, index: number, error: Error) => void;
    'verification-start': (step: string, index: number) => void;
    'verification-failed': (step: string, index: number) => void;
}

// =============================================================================
// Implementation
// =============================================================================

/**
 * State machine for managing complex deployments.
 */
export class DeploymentStateMachine extends EventEmitter {
    private state: DeploymentState = 'idle';
    private readonly steps: DeploymentStep[];
    private readonly options: Required<DeploymentOptions>;
    private session: DeploymentSession;
    private completedSteps: string[] = [];

    constructor(config: { steps: DeploymentStep[]; options?: DeploymentOptions }) {
        super();
        this.steps = config.steps;
        this.options = {
            autoRollback: config.options?.autoRollback ?? true,
            stepTimeoutMs: config.options?.stepTimeoutMs ?? 300000, // 5 min
            pauseBetweenSteps: config.options?.pauseBetweenSteps ?? false,
            initialData: config.options?.initialData ?? {},
        };
        this.session = this.createInitialSession();
    }

    private createInitialSession(): DeploymentSession {
        return {
            data: { ...this.options.initialData },
            checkpoints: [],
            currentStep: 0,
            startTime: 0,
            totalSteps: this.steps.length,
        };
    }

    /**
     * Get current state.
     */
    getState(): DeploymentState {
        return this.state;
    }

    /**
     * Get deployment session (read-only copy).
     */
    getSession(): DeploymentSession {
        return { ...this.session };
    }

    /**
     * Get completed steps.
     */
    getCompletedSteps(): string[] {
        return [...this.completedSteps];
    }

    private setState(newState: DeploymentState): void {
        const from = this.state;
        this.state = newState;
        this.emit('state-change', from, newState);
    }

    /**
     * Run the deployment.
     */
    async run(): Promise<DeploymentResult> {
        if (this.state !== 'idle') {
            throw new Error(`Cannot run deployment in state: ${this.state}`);
        }

        this.session = this.createInitialSession();
        this.session.startTime = Date.now();
        this.completedSteps = [];

        const rolledBackSteps: string[] = [];
        let rollbackPerformed = false;

        try {
            // Preflight
            this.setState('preflight');

            // Execute steps
            this.setState('deploying');

            for (let i = 0; i < this.steps.length; i++) {
                const step = this.steps[i];
                this.session.currentStep = i;

                const stepStart = Date.now();
                this.emit('step-start', step.name, i);

                try {
                    // Execute with timeout
                    await this.executeWithTimeout(
                        step.execute(this.session),
                        this.options.stepTimeoutMs,
                        `Step '${step.name}' timed out after ${this.options.stepTimeoutMs}ms`
                    );

                    // Verify if provided
                    if (step.verify) {
                        this.emit('verification-start', step.name, i);
                        const verified = await this.executeWithTimeout(
                            step.verify(this.session),
                            this.options.stepTimeoutMs,
                            `Verification for '${step.name}' timed out`
                        );

                        if (!verified) {
                            this.emit('verification-failed', step.name, i);
                            throw new Error(`Verification failed for step: ${step.name}`);
                        }
                    }

                    this.completedSteps.push(step.name);
                    this.session.checkpoints.push(step.name);
                    this.emit('step-complete', step.name, i, Date.now() - stepStart);

                } catch (error) {
                    this.emit('step-failed', step.name, i, error as Error);
                    throw error;
                }

                // Pause if configured
                if (this.options.pauseBetweenSteps && i < this.steps.length - 1) {
                    await new Promise(resolve => setTimeout(resolve, 100));
                }
            }

            // All steps complete
            this.setState('complete');

            return {
                success: true,
                state: 'complete',
                durationMs: Date.now() - this.session.startTime,
                stepsCompleted: this.completedSteps.length,
                rollbackPerformed: false,
                rolledBackSteps: [],
                data: { ...this.session.data },
            };

        } catch (error) {
            const failError = error as Error;

            // Rollback if enabled
            if (this.options.autoRollback && this.completedSteps.length > 0) {
                this.setState('rolling-back');
                rollbackPerformed = true;

                // Roll back in reverse order
                for (let i = this.completedSteps.length - 1; i >= 0; i--) {
                    const stepName = this.completedSteps[i];
                    const step = this.steps.find(s => s.name === stepName);

                    if (step?.rollback) {
                        this.emit('rolling-back', step.name, i);
                        try {
                            await this.executeWithTimeout(
                                step.rollback(this.session),
                                this.options.stepTimeoutMs,
                                `Rollback for '${step.name}' timed out`
                            );
                            rolledBackSteps.push(step.name);
                            this.emit('rollback-complete', step.name, i);
                        } catch (rollbackError) {
                            this.emit('rollback-failed', step.name, i, rollbackError as Error);
                            // Continue with other rollbacks
                        }
                    }
                }
            }

            this.setState('failed');

            return {
                success: false,
                state: 'failed',
                error: failError,
                durationMs: Date.now() - this.session.startTime,
                stepsCompleted: this.completedSteps.length,
                rollbackPerformed,
                rolledBackSteps,
                data: { ...this.session.data },
            };
        }
    }

    /**
     * Execute a promise with timeout.
     */
    private async executeWithTimeout<T>(
        promise: Promise<T>,
        timeoutMs: number,
        message: string
    ): Promise<T> {
        return new Promise<T>((resolve, reject) => {
            const timer = setTimeout(() => {
                reject(new Error(message));
            }, timeoutMs);

            promise
                .then((result) => {
                    clearTimeout(timer);
                    resolve(result);
                })
                .catch((error) => {
                    clearTimeout(timer);
                    reject(error);
                });
        });
    }

    /**
     * Reset to idle state for reuse.
     */
    reset(): void {
        if (this.state !== 'complete' && this.state !== 'failed') {
            throw new Error('Cannot reset while deployment is in progress');
        }
        this.state = 'idle';
        this.session = this.createInitialSession();
        this.completedSteps = [];
    }
}

/**
 * Create a deployment state machine with builder pattern.
 */
export function createDeployment(
    steps: DeploymentStep[],
    options?: DeploymentOptions
): DeploymentStateMachine {
    return new DeploymentStateMachine({ steps, options });
}
