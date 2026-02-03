# Visual Diagrams

## Architecture Overview

```mermaid
graph TD
    subgraph "Client Layer"
        Fluent["Fluent API (mset)"]
        Context["Core Context (IContext)"]
    end

    subgraph "Extension Layer"
        Secrets["Secrets Extension"]
        Topology["Topology Extension"]
        Executor["Executor Extension"]
    end

    subgraph "Provider Layer"
        SSH["SSH Provider"]
        Proxmox["Proxmox Provider"]
        Docker["Docker Provider"]
    end

    Fluent --> Context
    Context --> Secrets
    Context --> Topology
    Context --> Executor
    
    Context --> SSH
    Context --> Proxmox
    Context --> Docker

    SSH -.-> Executor
    Proxmox -.-> Executor
    Docker -.-> Executor
```

## Context Spawning & Lineage

How contexts evolve through a multi-hop operation.

```mermaid
sequenceDiagram
    participant Local as Local Context
    participant SSH as SSH Context (Jump)
    participant Target as Target Context
    
    Note over Local: Grants: [execute]
    
    Local->>Local: spawn('jump-host')
    activate Local
    Note right of Local: Resolves topology path
    Local->>SSH: Create Context
    deactivate Local
    
    Note over SSH: Grants: [execute, ssh:jump]
    
    SSH->>SSH: spawn('target-host')
    activate SSH
    SSH->>Target: Create Context
    deactivate SSH
    
    Note over Target: Grants: [execute, ssh:target]
    
    Target->>Target: use(ShellProvider)
    Target->>Target: exec('uptime')
```

## Secret Resolution Flow

How secrets are resolved Just-In-Time.

```mermaid
graph LR
    UserCode["User Code"] -->|1. use(SshProvider)| Context
    Context -->|2. claim(SSH_KEY)| Grants
    
    UserCode -->|3. connect()| SshProvider
    SshProvider -->|4. resolveSecret()| Context
    
    Context -->|5. onSecretResolve| SecretsExt["Secrets Extension"]
    SecretsExt -->|6. resolve| Chain["Secret Chain"]
    
    Chain -->|Try| Env["Env Vars"]
    Chain -->|Try| Vault["Vault File"]
    
    Vault -->|Return| Secret["Secret Value"]
```
