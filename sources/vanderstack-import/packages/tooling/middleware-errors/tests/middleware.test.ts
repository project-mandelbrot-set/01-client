/**
 * Tests for withErrorEnrichment middleware
 * 
 * TDD Red Phase: These tests define the expected behavior
 */

import { describe, it, expect, vi } from 'vitest';
import { withErrorEnrichment } from '../src/index.js';
import type { IExecutor, ExecutorResult, ExecutorOptions } from '@mset/executor';
import { AgentDiagnosticError } from '@mset/agent-errors';

// Mock executor that always fails
function createFailingExecutor(errorMessage: string): IExecutor {
    return {
        requiredGrant: undefined,
        priority: 0,
        execute: vi.fn().mockRejectedValue(new Error(errorMessage)),
    };
}

// Mock executor that succeeds
function createSuccessExecutor(): IExecutor {
    return {
        requiredGrant: undefined,
        priority: 0,
        execute: vi.fn().mockResolvedValue({ output: 'success', exitCode: 0 }),
    };
}

// Mock vault interface
interface MockVault {
    listKeys(): string[];
}

describe('withErrorEnrichment', () => {
    describe('success passthrough', () => {
        it('should pass through successful execution unchanged', async () => {
            const inner = createSuccessExecutor();
            const executor = withErrorEnrichment(inner, {});

            const result = await executor.execute('echo hello');

            expect(result.output).toBe('success');
            expect(inner.execute).toHaveBeenCalledWith('echo hello', undefined);
        });

        it('should preserve executor metadata', () => {
            const inner = createSuccessExecutor();
            const executor = withErrorEnrichment(inner, {});

            expect(executor.requiredGrant).toBe(inner.requiredGrant);
            expect(executor.priority).toBe(inner.priority);
        });
    });

    describe('error enrichment', () => {
        it('should convert plain Error to AgentDiagnosticError', async () => {
            const inner = createFailingExecutor('Something went wrong');
            const executor = withErrorEnrichment(inner, {});

            await expect(executor.execute('cmd')).rejects.toBeInstanceOf(AgentDiagnosticError);
        });

        it('should preserve original error message', async () => {
            const inner = createFailingExecutor('Original error message');
            const executor = withErrorEnrichment(inner, {});

            try {
                await executor.execute('cmd');
                expect.fail('Should have thrown');
            } catch (error) {
                expect((error as Error).message).toContain('Original error message');
            }
        });

        it('should include operation in diagnostics', async () => {
            const inner = createFailingExecutor('fail');
            const executor = withErrorEnrichment(inner, {});

            try {
                await executor.execute('apt upgrade');
                expect.fail('Should have thrown');
            } catch (error) {
                const diag = error as AgentDiagnosticError;
                expect(diag.diagnostics.operation).toContain('apt upgrade');
            }
        });
    });

    describe('SSH key not found pattern', () => {
        it('should suggest available keys when key not found', async () => {
            const inner = createFailingExecutor("SSH Key Secret 'WRONG_KEY' not found in resolved secrets.");
            const mockVault: MockVault = {
                listKeys: () => ['FLEET_SSH_PRIVATE_KEY', 'PROXMOX_KEY_PROXMOX_1', 'OTHER_SECRET'],
            };
            const executor = withErrorEnrichment(inner, { vault: mockVault });

            try {
                await executor.execute('cmd', { secrets: new Map() });
                expect.fail('Should have thrown');
            } catch (error) {
                const diag = error as AgentDiagnosticError;
                const suggestions = diag.diagnostics.suggestions.join(' ');
                expect(suggestions).toContain('FLEET_SSH_PRIVATE_KEY');
            }
        });

        it('should recommend FLEET key when available', async () => {
            const inner = createFailingExecutor("SSH Key Secret 'PROXMOX_KEY' not found");
            const mockVault: MockVault = {
                listKeys: () => ['FLEET_SSH_PRIVATE_KEY', 'OTHER'],
            };
            const executor = withErrorEnrichment(inner, { vault: mockVault });

            try {
                await executor.execute('cmd');
                expect.fail('Should have thrown');
            } catch (error) {
                const diag = error as AgentDiagnosticError;
                const suggestions = diag.diagnostics.suggestions.join(' ');
                expect(suggestions).toContain('FLEET_SSH_PRIVATE_KEY');
            }
        });

        it('should note when secrets map is empty', async () => {
            const inner = createFailingExecutor("SSH Key Secret 'KEY' not found in resolved secrets.");
            const executor = withErrorEnrichment(inner, {});

            try {
                await executor.execute('cmd', { secrets: new Map() });
                expect.fail('Should have thrown');
            } catch (error) {
                const diag = error as AgentDiagnosticError;
                const suggestions = diag.diagnostics.suggestions.join(' ');
                expect(suggestions).toContain('empty');
            }
        });
    });

    describe('SSH auth failure pattern', () => {
        it('should provide auth failure suggestions', async () => {
            const inner = createFailingExecutor('root@host: Permission denied (publickey,password).');
            const executor = withErrorEnrichment(inner, {});

            try {
                await executor.execute('cmd');
                expect.fail('Should have thrown');
            } catch (error) {
                const diag = error as AgentDiagnosticError;
                const suggestions = diag.diagnostics.suggestions.join(' ');
                expect(suggestions).toContain('rejected');
            }
        });
    });

    describe('topology routing pattern', () => {
        it('should provide routing suggestions when no path found', async () => {
            const inner = createFailingExecutor('No path found to target');
            const executor = withErrorEnrichment(inner, {});

            try {
                await executor.execute('cmd', { target: 'unknown-host' });
                expect.fail('Should have thrown');
            } catch (error) {
                const diag = error as AgentDiagnosticError;
                expect(diag.diagnostics.attempted).toContain('unknown-host');
            }
        });
    });

    describe('session preservation', () => {
        it('should include vault keys in session when available', async () => {
            const inner = createFailingExecutor("SSH Key Secret 'X' not found");
            const mockVault: MockVault = {
                listKeys: () => ['KEY_A', 'KEY_B'],
            };
            const executor = withErrorEnrichment(inner, { vault: mockVault });

            try {
                await executor.execute('cmd');
                expect.fail('Should have thrown');
            } catch (error) {
                const diag = error as AgentDiagnosticError;
                expect(diag.diagnostics.session?.availableKeys).toContain('KEY_A');
            }
        });
    });

    // === New pattern tests from case study gap analysis ===

    describe('SSH connection patterns', () => {
        it('should provide suggestions for host key verification failure', async () => {
            const inner = createFailingExecutor('Host key verification failed.');
            const executor = withErrorEnrichment(inner, {});

            try {
                await executor.execute('cmd');
                expect.fail('Should have thrown');
            } catch (error) {
                const diag = error as AgentDiagnosticError;
                const suggestions = diag.diagnostics.suggestions.join(' ');
                expect(suggestions).toContain('ssh-keygen -R');
            }
        });

        it('should provide suggestions for connection refused', async () => {
            const inner = createFailingExecutor('ssh: connect to host 192.168.1.1 port 22: Connection refused');
            const executor = withErrorEnrichment(inner, {});

            try {
                await executor.execute('cmd');
                expect.fail('Should have thrown');
            } catch (error) {
                const diag = error as AgentDiagnosticError;
                const suggestions = diag.diagnostics.suggestions.join(' ');
                expect(suggestions).toContain('sshd');
            }
        });

        it('should provide suggestions for connection timeout', async () => {
            const inner = createFailingExecutor('ssh: Connection timed out');
            const executor = withErrorEnrichment(inner, {});

            try {
                await executor.execute('cmd');
                expect.fail('Should have thrown');
            } catch (error) {
                const diag = error as AgentDiagnosticError;
                const suggestions = diag.diagnostics.suggestions.join(' ');
                expect(suggestions).toContain('network');
            }
        });
    });

    describe('Proxmox/LXC patterns', () => {
        it('should provide suggestions for template not found (exit 255)', async () => {
            const inner = createFailingExecutor('pct create failed with exit code 255: local:vztmpl/alpine-3.22.tar.xz');
            const executor = withErrorEnrichment(inner, {});

            try {
                await executor.execute('cmd');
                expect.fail('Should have thrown');
            } catch (error) {
                const diag = error as AgentDiagnosticError;
                const suggestions = diag.diagnostics.suggestions.join(' ');
                expect(suggestions).toContain('pveam list');
            }
        });

        it('should provide suggestions for LXC start failure', async () => {
            const inner = createFailingExecutor('CT 200 start failed');
            const executor = withErrorEnrichment(inner, {});

            try {
                await executor.execute('cmd');
                expect.fail('Should have thrown');
            } catch (error) {
                const diag = error as AgentDiagnosticError;
                const suggestions = diag.diagnostics.suggestions.join(' ');
                expect(suggestions).toContain('pct config');
            }
        });
    });

    describe('K3s/Kubernetes patterns', () => {
        it('should provide comprehensive K3s cgroup error guidance', async () => {
            const inner = createFailingExecutor('failed to find cpu cgroup (v2)');
            const executor = withErrorEnrichment(inner, {});

            try {
                await executor.execute('cmd');
                expect.fail('Should have thrown');
            } catch (error) {
                const diag = error as AgentDiagnosticError;
                const suggestions = diag.diagnostics.suggestions.join(' ');
                expect(suggestions).toContain('lxc.apparmor.profile');
                expect(suggestions).toContain('mount --make-rshared');
                expect(suggestions).toContain('KubeletInUserNamespace');
            }
        });

        it('should provide suggestions for K3s activating state', async () => {
            const inner = createFailingExecutor('k3s.service is activating');
            const executor = withErrorEnrichment(inner, {});

            try {
                await executor.execute('cmd');
                expect.fail('Should have thrown');
            } catch (error) {
                const diag = error as AgentDiagnosticError;
                const suggestions = diag.diagnostics.suggestions.join(' ');
                expect(suggestions).toContain('mount --make-rshared');
            }
        });
    });

    describe('General patterns', () => {
        it('should provide suggestions for command not found', async () => {
            const inner = createFailingExecutor('bash: jq: command not found');
            const executor = withErrorEnrichment(inner, {});

            try {
                await executor.execute('cmd');
                expect.fail('Should have thrown');
            } catch (error) {
                const diag = error as AgentDiagnosticError;
                const suggestions = diag.diagnostics.suggestions.join(' ');
                expect(suggestions).toContain('apt');
                expect(suggestions).toContain('apk');
            }
        });

        it('should provide suggestions for file not found', async () => {
            const inner = createFailingExecutor("ENOENT: no such file or directory '/tmp/missing.yaml'");
            const executor = withErrorEnrichment(inner, {});

            try {
                await executor.execute('cmd');
                expect.fail('Should have thrown');
            } catch (error) {
                const diag = error as AgentDiagnosticError;
                const suggestions = diag.diagnostics.suggestions.join(' ');
                expect(suggestions).toContain('/tmp/missing.yaml');
            }
        });
    });
});

