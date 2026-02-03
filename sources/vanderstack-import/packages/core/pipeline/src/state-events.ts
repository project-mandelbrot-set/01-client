/**
 * State Events - Event types for audit trail
 * 
 * These events capture the flow of state through the pipeline,
 * enabling dependency graph generation and compliance reporting.
 */

/**
 * Event emitted when a value is set in the pipeline.
 */
export interface ValueSetEvent {
    readonly type: 'VALUE_SET';
    readonly key: string;
    readonly value: unknown;
    readonly source: string;
    readonly timestamp: Date;
}

/**
 * Event emitted when a value is read from the pipeline.
 */
export interface ValueReadEvent {
    readonly type: 'VALUE_READ';
    readonly key: string;
    readonly consumer: string;
    readonly timestamp: Date;
}

/**
 * Event emitted when a transformation is applied.
 */
export interface TransformationEvent {
    readonly type: 'TRANSFORMATION';
    readonly inputs: readonly string[];
    readonly output: string;
    readonly transformer: string;
    readonly timestamp: Date;
}

/**
 * Union of all state events.
 */
export type StateEvent = ValueSetEvent | ValueReadEvent | TransformationEvent;

/**
 * Audit trace export format.
 */
export interface AuditTrace {
    /** All events in chronological order */
    readonly events: readonly StateEvent[];

    /** Dependency graph: consumer -> producers */
    readonly dependencies: Record<string, readonly string[]>;

    /** Summary statistics */
    readonly summary: {
        readonly totalEvents: number;
        readonly uniqueKeys: number;
        readonly producers: readonly string[];
        readonly consumers: readonly string[];
    };
}
