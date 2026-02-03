# Session Snapshot: execScript & CommunityScriptProvider Architecture

**Session End**: 2026-01-01T12:28:17 MST  
**Last Commit**: `4f1aa85` - docs(case-study): extend K3s journey with execScript and provider architecture discoveries  
**Repository**: project-mset-01-client  
**Status**: GREEN (all builds passing, tests passing)

---

## SECTION 1: The Epistemic State (Snapshot)

### Current Status

**Build Status**: ✅ GREEN
- All 45 packages build successfully
- Pre-commit hooks pass
- Git state is clean after push to origin main

**Test Status**: ✅ GREEN
- All Vitest tests pass
- `execScript()` verified working on single-hop and 2-hop SSH

**Git State**:
```
Commit: 4f1aa85
Branch: main
Remote: https://github.com/vanderstack/project-mset-01-client.git
Clean working tree
```

### Open Files in Mental Model

1. **`examples/k3s-step3-bootstrap.ts`** - The main deployment script attempting to deploy Alpine Docker LXC
2. **`examples/test-full-community-script.ts`** - The test harness for whiptail shim bypass (line 235 cursor position)
3. **`packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md`** - The case study document (just extended with 4 new discoveries)
4. **`packages/client/client-fluent/src/chain-builder.ts`** - Contains the working `execScript()` implementation at lines 784-807
5. **`packages/core/executor/src/ssh/interfaces.ts`** - Contains `ScriptOptions` interface

### The Next Line (PRECISE)

The very next action would be one of two paths:

**Path A: Continue debugging Alpine-Docker script (tactical)**
```bash
# 1. Curl the build.func and examine the advanced_settings() function
curl -sL https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/misc/build.func | sed -n '1131,1250p'

# 2. Map all 28 wizard steps to create exhaustive whiptail shim
# The shim needs entries for EACH step in this sequence:
#   Step 1: CT_TYPE selection
#   Step 2: CTID input  
#   Step 3: Hostname
#   Step 4: Disk size
#   ... through Step 28
```

**Path B: Design CommunityScriptProvider (strategic)**
```typescript
// File: packages/providers/provider-community-scripts/src/alpine-docker.ts

export interface AlpineDockerOptions {
  ctid: number;
  hostname: string;
  cores?: number;
  memory?: number;
  disk?: string;
  privileged?: boolean;
  storage?: string;
  installPortainer?: boolean;
  installDockerCompose?: boolean;
}

export function deployAlpineDocker(options: AlpineDockerOptions): Promise<void> {
  // 1. Generate whiptail shim with ALL 28 prompt responses
  // 2. Use execScript() to install shim + run community script
}
```

The user chose Path B (strategic provider approach) in their last message, but no code was written yet.

---

## SECTION 2: The "Lies" vs. "Reality" Audit (Map vs. Territory)

### Discrepancy 1: Community Script "Environment Variables Skip Dialogs"

**Expected Behavior (from community script docs/forums)**:
> "Set environment variables like `var_cpu`, `var_ram`, `CTID`, `HN` and the script will use those values."

**Observed Behavior (runtime)**:
The environment variables only set **defaults** for the whiptail dialogs. The dialogs STILL SHOW and wait for user input. The env vars just pre-populate the input fields.

**Why**: The community scripts are designed for interactive use. They have no true "headless" mode. The `DEBIAN_FRONTEND=noninteractive` trick only works for `debconf` prompts, not whiptail.

### Discrepancy 2: SSH Command Execution with Newlines

**Expected Behavior (intuition)**:
```typescript
// This should work - it's valid bash
await chain.exec(`
  echo "line 1"
  echo "line 2"
`);
```

**Observed Behavior (runtime)**:
Multi-line commands fail unpredictably because:
1. SSH wraps command in quotes
2. Multi-hop SSH adds another layer of quoting
3. Newlines get interpreted/mangled at each layer
4. Here-docs get their delimiters corrupted

**Why**: SSH command execution goes through multiple shell interpretation layers. By the time the command reaches the target, newlines have been substituted, special chars expanded, and quotes unbalanced.

**The Fix**: `execScript()` uses base64 encoding to completely sidestep all escaping issues:
```typescript
const b64 = Buffer.from(script, 'utf-8').toString('base64');
const command = `echo '${b64}' | base64 -d | bash -s`;
```

### Discrepancy 3: Double Quotes vs Single Quotes in Base64 Command

**Expected Behavior (first implementation)**:
```bash
echo "${b64}" | base64 -d | bash -s  # Should work
```

**Observed Behavior (runtime)**:
Shell expansion occurs WITHIN the base64 string. If the base64 contains `$` or other special chars, they get interpreted.

**Why**: Base64 encoding uses `+` and other chars, but the SURROUNDING shell command still processes `$` if double-quoted.

**The Fix**: 
```bash
echo '${b64}' | base64 -d | bash -s  # Single quotes prevent ANY expansion
```

This was a critical bug that took time to discover. Commit `ac7bc98` fixes it.

### Discrepancy 4: Whiptail Menu Returns "2" But Script Goes Wrong Path

**Expected Behavior**:
Returning "2" from whiptail `--menu` should trigger the `2 | advanced | ADVANCED)` case branch.

**Observed Behavior**:
The debug log shows:
```
WHIPTAIL SHIM CALLED: --menu "Community-Scripts Options" ...
RETURNING: 2 (Advanced)
WHIPTAIL SHIM CALLED: --menu "Community-Scripts Options" ...  # SAME MENU AGAIN!
RETURNING: 2 (Advanced)
[ERROR] No App Defaults available for Alpine-Docker
```

**Why**: The `advanced_settings()` function is a **28-step state machine wizard**. When it encounters an inputbox with an invalid or empty response, it triggers validation failure and restarts the flow. Our generic shim returns empty strings for prompts it doesn't specifically match, causing validation to fail and the state machine to reset.

**The Fix**: Need exhaustive prompt mapping for all 28 steps, not just the main menu.

---

## SECTION 3: The Canonical Truth (Codebase Atlas)

### Load-Bearing File 1: execScript() Implementation

**File**: `packages/client/client-fluent/src/chain-builder.ts`  
**Lines**: 784-807

```typescript
/**
 * Execute a multi-line script safely across SSH hops.
 * 
 * Uses base64 encoding to transmit the script, avoiding all quote/newline
 * escaping issues that occur with raw command strings.
 * 
 * @param script - The script content (multi-line safe)
 * @param options - Optional execution options including shell choice
 * @returns ExecThenable for chaining
 */
execScript(script: string, options?: ExecScriptOptions): ExecThenable {
    this.recordTrace('execScript', 'run', [script.substring(0, 100) + (script.length > 100 ? '...' : '')]);

    // Use keyManager to build base64-encoded command
    const shell = options?.shell ?? 'bash';
    const b64 = Buffer.from(script, 'utf-8').toString('base64');

    // IMPORTANT: Use single quotes around base64 to prevent any shell expansion.
    // Double quotes would cause shell to interpret $ and other special chars.
    const command = `echo '${b64}' | base64 -d | ${shell} -s`;

    // Delegate to exec with the safe command
    return this.exec(command, options);
}
```

**CRITICAL**: The single quotes on line 803 are essential. Double quotes BREAK this.

### Load-Bearing File 2: ChainThenable Interface

**File**: `packages/client/client-fluent/src/chain-builder.ts`  
**Lines**: 168-210 (approximate)

```typescript
export interface ChainThenable extends PromiseLike<ChainResult> {
    // ... other methods ...

    /**
     * Execute a multi-line script safely across SSH hops.
     * Uses base64 encoding to avoid quote/newline escaping issues.
     * 
     * @example
     * ```typescript
     * const script = `#!/bin/bash
     * echo "Multi-line works!"
     * hostname
     * `;
     * await mset().vault().ssh('host').execScript(script);
     * ```
     */
    execScript(script: string, options?: ExecScriptOptions): ExecThenable;
    
    // ... other methods ...
}
```

### Load-Bearing File 3: ScriptOptions Interface

**File**: `packages/core/executor/src/ssh/interfaces.ts`  
**Lines**: 68-77

```typescript
/**
 * Options for script execution through SSH.
 */
export interface ScriptOptions {
    /** Shell to use for execution (default: 'bash') */
    shell?: 'bash' | 'sh';
    /** Arguments to pass to the shell */
    shellArgs?: string[];
}
```

### Load-Bearing File 4: The Whiptail Shim Pattern

**File**: `examples/test-full-community-script.ts`  
**Lines**: 17-83 (Full whiptail shim with debug logging)

```bash
#!/bin/bash
# Shim for whiptail dialogs - outputs pre-configured values
# Log all calls for debugging
echo "WHIPTAIL SHIM CALLED: $*" >> /tmp/whiptail-shim.log

case "$*" in
  # Main menu - select "2" for Advanced Install
  *--menu*"Community-Scripts Options"*|*--menu*"Choose an option"*)
    echo "RETURNING: 2 (Advanced)" >> /tmp/whiptail-shim.log
    echo "2"
    ;;
  # Container ID prompt
  *--inputbox*"Container ID"*|*--inputbox*"CTID"*|*--inputbox*"CT ID"*)
    echo "RETURNING: 200" >> /tmp/whiptail-shim.log
    echo "200"
    ;;
  # Hostname prompt  
  *--inputbox*"Hostname"*|*--inputbox*"hostname"*)
    echo "RETURNING: k3s-bootstrap" >> /tmp/whiptail-shim.log
    echo "k3s-bootstrap"
    ;;
  # Disk size prompt
  *--inputbox*"Disk"*)
    echo "RETURNING: 4" >> /tmp/whiptail-shim.log
    echo "4"
    ;;
  # CPU cores prompt
  *--inputbox*"CPU"*|*--inputbox*"core"*)
    echo "RETURNING: 1" >> /tmp/whiptail-shim.log
    echo "1"
    ;;
  # RAM prompt
  *--inputbox*"RAM"*|*--inputbox*"memory"*)
    echo "RETURNING: 1024" >> /tmp/whiptail-shim.log
    echo "1024"
    ;;
  # Password prompts - empty
  *--passwordbox*)
    echo "RETURNING: (empty password)" >> /tmp/whiptail-shim.log
    echo ""
    ;;
  # Generic inputbox - return empty
  *--inputbox*)
    echo "RETURNING: (empty inputbox)" >> /tmp/whiptail-shim.log
    echo ""
    ;;
  # Yes/No prompts - generally answer yes (exit 0)
  *--yesno*)
    echo "RETURNING: yes (exit 0)" >> /tmp/whiptail-shim.log
    exit 0
    ;;
  # Radiolist - return empty (use default selection)
  *--radiolist*)
    echo "RETURNING: (empty radiolist)" >> /tmp/whiptail-shim.log
    echo ""
    ;;
  # Other menu prompts - return first option
  *--menu*)
    echo "RETURNING: 1 (generic menu)" >> /tmp/whiptail-shim.log
    echo "1"
    ;;
  # Default - success
  *)
    echo "RETURNING: (default success)" >> /tmp/whiptail-shim.log
    exit 0
    ;;
esac
```

**KEY INSIGHT**: The `*--inputbox*` catch-all returns empty string, which causes validation to fail. Each prompt needs specific matching.

### Load-Bearing File 5: The Deployment Script Pattern

**File**: `examples/test-full-community-script.ts`  
**Lines**: 89-123 (The deployment wrapper script)

```bash
#!/bin/bash
echo "=== Running community script with whiptail shim ==="

# Create and install whiptail shim
SHIM_DIR=$(mktemp -d)
echo '${shimBase64}' | base64 -d > "$SHIM_DIR/whiptail"
chmod +x "$SHIM_DIR/whiptail"
export PATH="$SHIM_DIR:$PATH"
trap "rm -rf $SHIM_DIR" EXIT

echo "Shim installed at: $(which whiptail)"

# Set environment variables
export TERM=xterm
export CTID=200
export HN=k3s-bootstrap
export var_cpu=1
export var_ram=1024
export var_disk=4
export var_os=alpine
export var_version=3.22
export var_unprivileged=1
export PCT_STORAGE=local-lvm

echo ""
echo "Environment set. Downloading and running script..."
echo ""

# Run the script with stdin pre-answering (for install script prompts)
# n=no portainer, n=no agent, y=docker compose, n=no socket
printf 'n\\nn\\ny\\nn\\n' | bash -c "$(wget -qLO - ${scriptUrl})"

echo ""
echo "=== Script execution complete ==="
```

---

## SECTION 4: The Graveyard of Failed Attempts (Anti-Patterns)

### ❌ FAILED ATTEMPT 1: Here-docs over SSH

**What was tried**:
```typescript
const command = `cat > /tmp/script.sh << 'EOF'
${scriptContent}
EOF
bash /tmp/script.sh`;
```

**Why it failed**: The `EOF` delimiter gets mangled across SSH hops. The here-doc never terminates correctly, resulting in errors like:
```
-bash: warning: here-document at line 1 delimited by end-of-file (wanted `EOF')
```

**DO NOT ATTEMPT**: Here-docs across multi-hop SSH. Use base64 encoding instead.

### ❌ FAILED ATTEMPT 2: Double Quotes Around Base64

**What was tried**:
```typescript
const command = `echo "${b64}" | base64 -d | bash -s`;
```

**Why it failed**: Shell interprets `$` and other special characters inside double quotes. Even though base64 is usually safe, the SHELL COMMAND ITSELF processes the string before the echo happens.

**The Fix**: Use single quotes: `echo '${b64}'`

### ❌ FAILED ATTEMPT 3: printf with Template Literal Variable Expansion

**What was tried**:
```typescript
const b64 = Buffer.from(shim).toString('base64');
const command = `printf '%s' "${b64}" | base64 -d > file`;
```

**Why it failed**: The `${b64}` in the template literal is a JavaScript variable, but it gets embedded into a shell command where `${}` has meaning. Quoting becomes impossible.

**The Fix**: Use single quotes and embed the base64 directly: `echo '${b64}'`

### ❌ FAILED ATTEMPT 4: Generic Whiptail Shim with Catch-All

**What was tried**:
```bash
case "$*" in
  *--inputbox*) echo "" ;;  # Catch-all for unknown inputs
  *) exit 0 ;;
esac
```

**Why it failed**: The `advanced_settings()` function is a 28-step state machine. When a prompt gets an empty or invalid response, validation fails and the state machine resets to the beginning. This causes the main menu to show again, creating an infinite loop.

**DO NOT ATTEMPT**: Generic catch-all responses for community script whiptail prompts. Each prompt must be specifically matched with a valid value.

### ❌ FAILED ATTEMPT 5: Expecting Environment Variables to Skip Dialogs

**What was tried**:
```bash
export CTID=200
export HN=k3s-bootstrap
export var_cpu=1
# ... etc
bash -c "$(wget script.sh)"
```

**Why it failed**: Environment variables only set DEFAULT values in the whiptail dialogs. They do NOT skip the dialogs. The user still has to press Enter or make selections.

**DO NOT ATTEMPT**: Using environment variables alone to skip whiptail dialogs.

### ❌ FAILED ATTEMPT 6: PTY Allocation with Expect-Style Pre-Answering

**What was tried**:
```typescript
await chain.ssh('host', { pty: true }).exec(command);
// with stdin piping
```

**Why it failed**: PTY allocation works (the dialogs render correctly in a terminal), but whiptail still waits for keyboard input. You cannot pre-answer whiptail prompts via stdin because whiptail reads from the terminal, not stdin.

**DO NOT ATTEMPT**: Pre-answering whiptail prompts via stdin. It works for `read` prompts, not whiptail.

---

## SECTION 5: Git & Historical Nuance

### Chesterton's Fences

#### 1. The Single-Quote Fix in execScript()

```typescript
// Line 803 of chain-builder.ts
const command = `echo '${b64}' | base64 -d | ${shell} -s`;
//                    ^     ^--- THESE SINGLE QUOTES ARE CRITICAL
```

This looks like a style choice but it is NOT. Double quotes cause shell expansion inside the base64 content, which can corrupt the script. This fix is in commit `ac7bc98`.

#### 2. The SSH -v Flag in Examples

Some test scripts use `ssh -v` for debugging. This is intentional during development to trace multi-hop SSH issues. Can be removed for production but helps diagnose escaping problems.

#### 3. The `/tmp/whiptail-shim.log` Debug Log

The shim writes all whiptail calls to this log file. This is intentional for debugging the 28-step wizard. The log MUST be retrieved after script execution to understand which prompts were triggered:

```typescript
const logResult = await chain.exec('cat /tmp/whiptail-shim.log 2>/dev/null; rm -f /tmp/whiptail-shim.log');
console.log(logResult.stdout);
```

### Coding Style

**Primary Patterns in 01 Client**:

1. **TypeScript with strict mode** - All files use `strict: true`
2. **Fluent API pattern** - Methods return `this` or chainable thenables
3. **ExecThenable pattern** - Promise-like objects that also allow method chaining
4. **Options objects, not positional params** - `exec(command, { pty: true })` not `exec(command, true)`
5. **Base64 for binary/script transmission** - Never raw strings with escaping
6. **Buffer.from() for encoding** - Node.js standard, not atob/btoa

---

## SECTION 6: Environment State

### Exact Tool Versions

```
Node.js: v22.21.0
pnpm: 10.26.2
TypeScript: (via tsup, version varies per package)
tsup: 8.5.1
Vitest: (per package configuration)
```

### CLI Commands That ACTUALLY Work

#### Build the client packages:
```bash
cd /config/Antigravity/project-mset-01-client
pnpm --filter @mset/client-fluent build && pnpm --filter @mset/client build
```

#### Run a test script:
```bash
pnpm tsx examples/test-exec-script.ts
```

#### Test the whiptail shim:
```bash
pnpm tsx examples/test-whiptail-shim.ts  # Tests shim in isolation
pnpm tsx examples/test-full-community-script.ts  # Full deployment attempt
```

#### Retrieve whiptail shim debug log from remote:
```bash
pnpm tsx -e "
import { mset } from '@mset/client';
mset({ projectRoot: '.' })
  .vault()
  .ssh(proxmox1)
  .ssh(proxmox4)
  .exec('cat /tmp/whiptail-shim.log')
  .then(r => console.log(r.stdout));
"
```

(Note: This inline tsx command may fail due to module resolution. Use a file-based script instead.)

#### Git commit with pre-commit hooks:
```bash
git add -A && git commit -m "message"
# Pre-commit runs: pnpm turbo build (45 packages)
# Takes ~2-3 minutes
```

### SSH Topology

```
Local Machine
     │
     └─> server-1.homelab.example (Jump Box)
              │
              ├─> server-2.homelab.example
              ├─> server-3.homelab.example
              └─> server-4.homelab.example (Current Target)
```

**Key**: `FLEET_SSH_PRIVATE_KEY` in vault (`secrets.enc.json`)

### Vault Secrets Required

```
PROXMOX_HOST_1=server-1.homelab.example
PROXMOX_HOST_2=server-2.homelab.example
PROXMOX_HOST_3=server-3.homelab.example
PROXMOX_HOST_4=server-4.homelab.example
FLEET_SSH_PRIVATE_KEY=<private key content>
```

---

## SECTION 7: The Strategic Decision Point

The user has decided to pursue **Path B: CommunityScriptProvider Architecture**.

### The Three-Tier Strategy (Agreed Upon)

**Tier 1: Script-Specific Providers (Immediate)**
```typescript
await chain.communityScript('alpine-docker', {
  ctid: 200,
  hostname: 'k3s-bootstrap',
  cores: 1,
  memory: 1024,
  disk: '4G',
});
```

**Tier 2: Declarative Prompt Manifests (Medium-term)**
```yaml
# alpine-docker.manifest.yaml
script: https://raw.githubusercontent.com/.../alpine-docker.sh
prompts:
  - pattern: "*--menu*Community-Scripts*"
    response: "2"
  - pattern: "*--inputbox*Container ID*"
    bind: ctid
```

**Tier 3: Static Go Binary Shim (Strategic)**
- Cross-platform, no libc dependency
- Parses whiptail arguments semantically
- Reads config from environment

### Market Opportunity Identified

If 01 client provides:
1. Standard way to run community scripts non-interactively
2. Manifest format maintainers can adopt
3. CI testing helpers for script authors

Then 01 client becomes:
- The bridge between click-through scripts and declarative automation
- The testing tool for Proxmox community script maintainers
- The de facto standard for non-interactive Proxmox automation

---

## APPENDIX A: Key File Locations

```
packages/client/client-fluent/src/chain-builder.ts     # execScript() at 784-807
packages/core/executor/src/ssh/interfaces.ts           # ScriptOptions interface
examples/k3s-step3-bootstrap.ts                        # Main deployment attempt
examples/test-exec-script.ts                           # Simple execScript tests
examples/test-whiptail-shim.ts                         # Shim isolation test
examples/test-full-community-script.ts                 # Full deployment test
examples/test-large-script.ts                          # Large script test
examples/test-nested-base64.ts                         # Nested base64 test
examples/debug-bash.ts                                 # Remote bash debugging
packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md  # Case study
```

## APPENDIX B: The 28-Step Wizard (To Be Mapped)

The `advanced_settings()` function at line 1131 of `build.func` has 28 steps. These need to be mapped to create a complete whiptail shim:

```
Step 1:  Container Type (CT_TYPE) - privileged/unprivileged
Step 2:  Container ID (CTID) - integer
Step 3:  Hostname
Step 4:  Disk Size
Step 5:  CPU Cores
Step 6:  RAM
Step 7:  Root Password
Step 8:  SSH Key (optional)
Step 9:  Bridge selection
Step 10: Static IP or DHCP
Step 11: IP Address (if static)
Step 12: Gateway (if static)
Step 13: VLAN tag (optional)
Step 14: MTU (optional)
Step 15: MAC address (optional)
Step 16: DNS server
Step 17: Search domain
Step 18: IPv6 (optional)
Step 19: Verbose mode
Step 20-28: Various features (FUSE, TUN, nesting, etc.)
```

Each step has validation. Invalid responses cause state machine reset.

---

**END OF SNAPSHOT**

*Generated: 2026-01-01T12:28:17 MST*
*Next Session: Implement CommunityScriptProvider with exhaustive prompt mapping*
