/**
 * AuditedPipeline Tests
 */

import { describe, it, expect } from 'vitest';
import { AuditedPipeline, createPipeline } from '../src/audited-pipeline.js';

// Test augmentation for StateRegistry
declare module '@mset/types' {
    interface StateRegistry {
        'test:value': string;
        'test:number': number;
        'test:object': { foo: string };
    }
}

describe('AuditedPipeline', () => {
    describe('set/get', () => {
        it('should set and get values', () => {
            const pipeline = createPipeline()
                .set('test:value', 'hello', 'TestProvider');

            const value = pipeline.get('test:value', 'Consumer');
            expect(value).toBe('hello');
        });

        it('should track multiple values', () => {
            const pipeline = createPipeline()
                .set('test:value', 'hello', 'Provider1')
                .set('test:number', 42, 'Provider2');

            expect(pipeline.get('test:value', 'Consumer')).toBe('hello');
            expect(pipeline.get('test:number', 'Consumer')).toBe(42);
        });

        it('should support object values', () => {
            const pipeline = createPipeline()
                .set('test:object', { foo: 'bar' }, 'ObjectProvider');

            const obj = pipeline.get('test:object', 'Consumer');
            expect(obj.foo).toBe('bar');
        });
    });

    describe('has', () => {
        it('should return false for unset keys', () => {
            const pipeline = createPipeline();
            expect(pipeline.has('test:value')).toBe(false);
        });

        it('should return true for set keys', () => {
            const pipeline = createPipeline()
                .set('test:value', 'hello', 'TestProvider');

            expect(pipeline.has('test:value')).toBe(true);
        });
    });

    describe('event recording', () => {
        it('should record VALUE_SET events', () => {
            const pipeline = createPipeline()
                .set('test:value', 'hello', 'TestProvider');

            const events = pipeline.getEvents();
            expect(events).toHaveLength(1);
            expect(events[0].type).toBe('VALUE_SET');
            expect((events[0] as any).key).toBe('test:value');
            expect((events[0] as any).source).toBe('TestProvider');
        });

        it('should record VALUE_READ events', () => {
            const pipeline = createPipeline()
                .set('test:value', 'hello', 'Producer');

            pipeline.get('test:value', 'Consumer');

            const events = pipeline.getEvents();
            expect(events).toHaveLength(2);
            expect(events[1].type).toBe('VALUE_READ');
            expect((events[1] as any).consumer).toBe('Consumer');
        });
    });

    describe('exportTrace', () => {
        it('should build dependency graph', () => {
            const pipeline = createPipeline()
                .set('test:value', 'hello', 'Producer');

            pipeline.get('test:value', 'Consumer');

            const trace = pipeline.exportTrace();
            expect(trace.dependencies['Consumer']).toContain('Producer');
        });

        it('should include summary statistics', () => {
            const pipeline = createPipeline()
                .set('test:value', 'hello', 'Producer')
                .set('test:number', 42, 'Producer2');

            pipeline.get('test:value', 'Consumer');

            const trace = pipeline.exportTrace();
            expect(trace.summary.totalEvents).toBe(3);
            expect(trace.summary.uniqueKeys).toBe(2);
            expect(trace.summary.producers).toContain('Producer');
            expect(trace.summary.producers).toContain('Producer2');
            expect(trace.summary.consumers).toContain('Consumer');
        });
    });

    describe('inheritance', () => {
        it('should inherit state from parent', () => {
            const parent = createPipeline()
                .set('test:value', 'from-parent', 'ParentProvider');

            const child = new AuditedPipeline(parent);

            expect(child.has('test:value')).toBe(true);
            // Note: get() requires type-level tracking, so we use has() here
        });

        it('should inherit events from parent', () => {
            const parent = createPipeline()
                .set('test:value', 'from-parent', 'ParentProvider');

            const child = new AuditedPipeline(parent);

            expect(child.getEvents()).toHaveLength(1);
        });
    });
});
