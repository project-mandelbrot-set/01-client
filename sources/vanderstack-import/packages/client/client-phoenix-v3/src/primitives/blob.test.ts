/**
 * Blob Primitive Tests
 * 
 * Verifies the core blob behavior:
 * - Creation with brand
 * - morph() transformation
 * - Type inference through morphs
 */

import { describe, it, expect } from 'vitest';
import { createBlob, isBlob, BlobBrand, type Blob, type Shaper } from './blob.js';

describe('Blob', () => {
    describe('createBlob', () => {
        it('should create a blob with the brand', () => {
            const blob = createBlob({});
            expect(BlobBrand in blob).toBe(true);
            expect(blob[BlobBrand]).toBe(true);
        });

        it('should include initial properties', () => {
            const blob = createBlob({ name: 'test', value: 42 });
            expect(blob.name).toBe('test');
            expect(blob.value).toBe(42);
        });

        it('should have morph method', () => {
            const blob = createBlob({});
            expect(typeof blob.morph).toBe('function');
        });
    });

    describe('isBlob', () => {
        it('should return true for blobs', () => {
            const blob = createBlob({});
            expect(isBlob(blob)).toBe(true);
        });

        it('should return false for non-blobs', () => {
            expect(isBlob({})).toBe(false);
            expect(isBlob({ morph: () => { } })).toBe(false);
        });
    });

    describe('morph', () => {
        it('should transform using identity shaper', () => {
            const blob = createBlob({ x: 1 });

            const IdentityShaper: Shaper<Blob<{ x: number }>, Blob<{ x: number }>> = {
                name: 'Identity',
                shape: (input) => input
            };

            const result = blob.morph(IdentityShaper);
            expect(result.x).toBe(1);
        });

        it('should transform using extending shaper', () => {
            const blob = createBlob({ x: 1 });

            const ExtendingShaper = {
                name: 'Extending',
                shape: (input: Blob<{ x: number }>) => createBlob({ ...input, y: 2 })
            } satisfies Shaper<Blob<{ x: number }>, Blob<{ x: number; y: number }>>;

            const result = blob.morph(ExtendingShaper);
            expect(result.x).toBe(1);
            expect(result.y).toBe(2);
        });

        it('should allow complete reshaping', () => {
            const blob = createBlob({ original: true });

            const ReshapeShaper = {
                name: 'Reshape',
                shape: (_input: Blob<{ original: boolean }>) => ({
                    transformed: true,
                    data: 'new shape'
                })
            } satisfies Shaper<Blob<{ original: boolean }>, { transformed: boolean; data: string }>;

            const result = blob.morph(ReshapeShaper);
            expect(result.transformed).toBe(true);
            expect(result.data).toBe('new shape');
            // Note: result is NOT a blob - shaper returned plain object
            expect(isBlob(result)).toBe(false);
        });

        it('should provide closure over input in shaper', () => {
            const blob = createBlob({ secret: 'hidden' });
            let capturedSecret: string | undefined;

            const CapturingShaper = {
                name: 'Capturing',
                shape: (input: Blob<{ secret: string }>) => {
                    capturedSecret = input.secret;
                    return { revealed: true };
                }
            } satisfies Shaper<Blob<{ secret: string }>, { revealed: boolean }>;

            blob.morph(CapturingShaper);
            expect(capturedSecret).toBe('hidden');
        });
    });
});
