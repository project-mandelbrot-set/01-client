/**
 * State Registry - Type registry for audited state keys
 * 
 * This interface is extended via module augmentation by providers
 * that want to participate in compile-time state tracking.
 * 
 * @example
 * // In your provider package:
 * declare module '@mset/types' {
 *     interface StateRegistry {
 *         'tailscale:device-ip': string;
 *         'tailscale:auth-key': string;
 *     }
 * }
 */

import type { StateRegistry } from '@mset/types';

/**
 * Union type of all registered state keys.
 * Falls back to `string` when no providers have augmented the registry,
 * allowing the pipeline to work in a fully dynamic mode.
 */
export type StateKey = keyof StateRegistry extends never
    ? string
    : keyof StateRegistry;

/**
 * Get the value type for a specific state key.
 * Returns `unknown` for dynamic (string) keys when registry is empty.
 */
export type StateValue<K extends StateKey> = keyof StateRegistry extends never
    ? unknown
    : K extends keyof StateRegistry
    ? StateRegistry[K]
    : unknown;
