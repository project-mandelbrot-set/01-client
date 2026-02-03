/**
 * @mset/exec-ssh - Temporary Resource Management
 * 
 * RAII-style helpers for managing temporary files and cleanup.
 */

import * as fs from 'fs';

/**
 * Represents a temporary resource that needs cleanup.
 */
export interface TempResource {
    /** Path to the temporary file */
    path: string;
    /** Optional description for debugging */
    description?: string;
}

/**
 * Execute a callback with temporary resources, ensuring cleanup.
 * 
 * @example
 * ```typescript
 * const result = await withTempResources(
 *     async () => {
 *         // Create temp files
 *         const path = '/tmp/myfile';
 *         fs.writeFileSync(path, 'data');
 *         return [{ path }];
 *     },
 *     async (resources) => {
 *         // Use the temp files
 *         return someFunctionUsingResources(resources);
 *     }
 * );
 * // Temp files are automatically cleaned up
 * ```
 */
export async function withTempResources<T>(
    acquire: () => Promise<TempResource[]>,
    use: (resources: TempResource[]) => Promise<T>
): Promise<T> {
    const resources = await acquire();

    try {
        return await use(resources);
    } finally {
        // Cleanup all resources
        for (const resource of resources) {
            if (fs.existsSync(resource.path)) {
                try {
                    fs.unlinkSync(resource.path);
                } catch (e) {
                    console.warn(`[withTempResources] Failed to cleanup ${resource.path}:`, e);
                }
            }
        }
    }
}

/**
 * Create a temp file writer with automatic cleanup.
 */
export function createTempFileWriter(basePath: string = '/tmp'): {
    write: (content: string, prefix?: string) => TempResource;
    cleanup: () => void;
} {
    const files: TempResource[] = [];

    return {
        write(content: string, prefix: string = 'temp'): TempResource {
            const path = `${basePath}/${prefix}_${Date.now()}_${Math.random().toString(36).substring(7)}`;
            fs.writeFileSync(path, content, { mode: 0o600 });
            const resource = { path };
            files.push(resource);
            return resource;
        },
        cleanup() {
            for (const resource of files) {
                if (fs.existsSync(resource.path)) {
                    try {
                        fs.unlinkSync(resource.path);
                    } catch (e) {
                        console.warn(`[createTempFileWriter] Failed to cleanup ${resource.path}:`, e);
                    }
                }
            }
            files.length = 0;
        }
    };
}
