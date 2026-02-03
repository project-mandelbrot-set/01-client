/**
 * Type Helper Tests - ExtractStateKeys and related types
 */

import { describe, it, expectTypeOf } from 'vitest';
import type {
    Grant,
    CapGrant,
    SecGrant,
    StateGrant,
    NetGrant,
    ResourceGrant,
    ExtractStateKeys,
    ExtractSecretKeys,
    ExtractCapabilities,
    ExtractNetworkRequirements,
    ExtractResources,
    HasState,
    RequiresState,
} from '../src/index.js';

describe('ExtractStateKeys', () => {
    it('should extract state keys from mixed grants', () => {
        type G = CapGrant<'execute'> | StateGrant<'tailscale:ip'> | StateGrant<'ssh:session'>;
        type Keys = ExtractStateKeys<G>;

        expectTypeOf<Keys>().toEqualTypeOf<'tailscale:ip' | 'ssh:session'>();
    });

    it('should return never for grants without state', () => {
        type G = CapGrant<'execute'> | SecGrant<'SSH_KEY'>;
        type Keys = ExtractStateKeys<G>;

        expectTypeOf<Keys>().toEqualTypeOf<never>();
    });

    it('should work with single state grant', () => {
        type G = StateGrant<'deployment:result'>;
        type Keys = ExtractStateKeys<G>;

        expectTypeOf<Keys>().toEqualTypeOf<'deployment:result'>();
    });
});

describe('ExtractSecretKeys', () => {
    it('should extract secret keys from mixed grants', () => {
        type G = CapGrant<'execute'> | SecGrant<'SSH_KEY'> | SecGrant<'API_TOKEN'>;
        type Secrets = ExtractSecretKeys<G>;

        expectTypeOf<Secrets>().toEqualTypeOf<'SSH_KEY' | 'API_TOKEN'>();
    });

    it('should return never for grants without secrets', () => {
        type G = CapGrant<'execute'> | StateGrant<'foo'>;
        type Secrets = ExtractSecretKeys<G>;

        expectTypeOf<Secrets>().toEqualTypeOf<never>();
    });
});

describe('ExtractCapabilities', () => {
    it('should extract capabilities from mixed grants', () => {
        type G = CapGrant<'execute'> | SecGrant<'SSH_KEY'> | CapGrant<'trace'>;
        type Caps = ExtractCapabilities<G>;

        expectTypeOf<Caps>().toEqualTypeOf<'execute' | 'trace'>();
    });

    it('should return never for grants without capabilities', () => {
        type G = SecGrant<'SSH_KEY'> | StateGrant<'foo'>;
        type Caps = ExtractCapabilities<G>;

        expectTypeOf<Caps>().toEqualTypeOf<never>();
    });
});

describe('ExtractNetworkRequirements', () => {
    it('should extract network requirements from mixed grants', () => {
        type G = CapGrant<'execute'> | NetGrant<'direct-ssh'> | NetGrant<'reliable-transfer'>;
        type Nets = ExtractNetworkRequirements<G>;

        expectTypeOf<Nets>().toEqualTypeOf<'direct-ssh' | 'reliable-transfer'>();
    });

    it('should return never for grants without network requirements', () => {
        type G = CapGrant<'execute'> | StateGrant<'foo'>;
        type Nets = ExtractNetworkRequirements<G>;

        expectTypeOf<Nets>().toEqualTypeOf<never>();
    });
});

describe('ExtractResources', () => {
    it('should extract resources from mixed grants', () => {
        type G = CapGrant<'execute'> | ResourceGrant<'ssh-connection'> | ResourceGrant<'db-pool'>;
        type Resources = ExtractResources<G>;

        expectTypeOf<Resources>().toEqualTypeOf<'ssh-connection' | 'db-pool'>();
    });

    it('should return never for grants without resources', () => {
        type G = CapGrant<'execute'> | StateGrant<'foo'>;
        type Resources = ExtractResources<G>;

        expectTypeOf<Resources>().toEqualTypeOf<never>();
    });
});

describe('HasState', () => {
    it('should return true when state key is present', () => {
        type G = StateGrant<'tailscale:ip'> | CapGrant<'execute'>;
        type HasIp = HasState<G, 'tailscale:ip'>;

        expectTypeOf<HasIp>().toEqualTypeOf<true>();
    });

    it('should return false when state key is not present', () => {
        type G = StateGrant<'tailscale:ip'> | CapGrant<'execute'>;
        type HasSession = HasState<G, 'ssh:session'>;

        expectTypeOf<HasSession>().toEqualTypeOf<false>();
    });
});

describe('RequiresState', () => {
    it('should create StateGrant union from key strings', () => {
        type Required = RequiresState<'tailscale:ip' | 'ssh:session'>;
        type Expected = StateGrant<'tailscale:ip' | 'ssh:session'>;

        expectTypeOf<Required>().toEqualTypeOf<Expected>();
    });

    it('should work with single key', () => {
        type Required = RequiresState<'deployment:result'>;

        expectTypeOf<Required>().toEqualTypeOf<StateGrant<'deployment:result'>>();
    });
});
