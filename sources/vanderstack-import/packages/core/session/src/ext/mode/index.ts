/**
 * @mset/session/ext/mode - Core Mode Extension
 * 
 * Provides CoreModeAPI for encapsulated mode grant forking.
 */

export {
    createCoreModeAPI,
    type CoreModeAPI,
    type ModeRealGrant,
    type ModeTraceGrant,
    type ModeMockGrant,
    type ModeDryRunGrant,
    type ExecutionMode,
} from './extension.js';
