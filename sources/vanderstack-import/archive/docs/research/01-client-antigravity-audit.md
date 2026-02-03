# Antigravity Workloads Audit (Project MSET 01 Client)

This document consolidates the research and reverse-engineering findings for the Antigravity workloads hosted on **Proxmox 1 (LXC 100)**.

---

## 🏗️ Infrastructure & Workload Overview

- **Host**: Proxmox 1 (`server-1.homelab.example`)
- **Container**: LXC 100
- **Management**: Docker with Portainer Stacks
- **Network**: Tailscale (Tailnet) with Cloudflare DNS
- **Persistence**: All persistent data is stored in `/var/lib/appdata/` on the LXC host.

### Instance Details

| Instance | Tailscale Hostname | Tailscale IP | Public DNS | Status |
| :--- | :--- | :--- | :--- | :--- |
| **antigravity-1** | `antigravity-1-caddy-tailscale` | `100.75.155.121` | `antigravity-1.exampledomain.com` | Online |
| **antigravity-2** | `antigravity-2-caddy-tailscale` | `100.103.122.101` | `antigravity-2.exampledomain.com`, `chat.exampledomain.com` | Online |
| **antigravity-3** | `antigravity-3-caddy-tailscale` | `100.104.138.95` | `antigravity-3.exampledomain.com` | Offline |
| **antigravity-4** | `antigravity-4-caddy-tailscale` | `100.112.56.29` | `antigravity-4.exampledomain.com` | Offline |

### Stack Components

Each stack consists of:
1.  **`caddy-tailscale`**: Unified container for Tailscale connectivity, Caddy reverse proxy, and Cloudflare DNS challenges.
2.  **`antigravity`**: Application container running `antigravity:alpha-4`.
3.  **Special Services (`antigravity-2`)**: Includes LiveKit Server and Redis for real-time communication.

---

## 🔐 Security & Networking

- **Tailnet**: Each stack joins the Tailnet as a separate node.
- **SSL/TLS**: Managed by Caddy using the Cloudflare DNS-01 challenge.
- **Privilege**: Antigravity containers run with `privileged: true` and `ipc: host` for system access and shared memory.
- **GPU**: Configured for Intel GPU acceleration via `/dev/dri`.

---

## 📂 Volume Mapping (LXC Host)

| Component | Host Path |
| :--- | :--- |
| **Caddy Config** | `/var/lib/appdata/[stack]-caddy-tailscale/Caddyfile` |
| **Tailscale Data** | `/var/lib/appdata/tailscale/[stack]-caddy-tailscale/` |
| **App Config** | `/var/lib/docker/volumes/[stack]_antigravity_config/_data/` |
| **Portainer Stacks** | `/var/lib/docker/volumes/portainer_data/_data/compose/[id]/` |

---

## 🛠️ Reconstructed Dockerfile (`antigravity:alpha-4`)

The following Dockerfile was reconstructed by inspecting the image layers and configuration.

```dockerfile
FROM lscr.io/linuxserver/baseimage-selkies:ubuntu-noble

# Metadata
LABEL maintainer="DevOps Engineer"
LABEL description="Google Antigravity IDE on Ubuntu 24.04 with Selkies-GStreamer (Optimized)"

# Build Arguments
ARG DESKTOP_ENV=kiosk

# Environment Variables
ENV TITLE="Google Antigravity"
ENV DEBIAN_FRONTEND=noninteractive
ENV HOME=/config
ENV SELKIES_RESOLUTION=1280x720

# Install system packages
RUN echo "**** install system packages ****" && \
    apt-get update && \
    apt-get install -y --no-install-recommends \
    dbus-x11 \
    libgtk-3-0 \
    libnss3 \
    libxss1 \
    libasound2t64 \
    libgbm1 \
    libxshmfence1 \
    fonts-liberation \
    fonts-noto-cjk \
    curl \
    wget \
    git \
    python3 \
    python3-pip \
    python3-venv \
    build-essential \
    sudo \
    gpg \
    gnupg \
    software-properties-common && \
    if [ "$DESKTOP_ENV" = "kiosk" ]; then \
        apt-get install -y --no-install-recommends openbox; \
    else \
        apt-get install -y --no-install-recommends xfce4 xfce4-terminal xfce4-goodies; \
    fi && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/* /var/tmp/* /tmp/*

# Install browser and Antigravity
RUN echo "**** install browser and tools ****" && \
    add-apt-repository ppa:mozillateam/ppa -y && \
    apt-get update && \
    apt-get install -y --no-install-recommends firefox-esr && \
    echo "**** install antigravity ****" && \
    mkdir -p /etc/apt/keyrings && \
    curl -fsSL https://us-central1-apt.pkg.dev/doc/repo-signing-key.gpg | \
    gpg --dearmor -o /etc/apt/keyrings/antigravity-repo-key.gpg && \
    echo "deb [signed-by=/etc/apt/keyrings/antigravity-repo-key.gpg] https://us-central1-apt.pkg.dev/projects/antigravity-auto-updater-dev/ antigravity-debian main" | \
    tee /etc/apt/sources.list.d/antigravity.list > /dev/null && \
    apt-get update && \
    apt-get install -y antigravity && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/* /var/tmp/* /tmp/*

# Configuration and Defaults
RUN mkdir -p /defaults && \
    echo '{\n  "editor.minimap.enabled": false,\n  "editor.smoothScrolling": false,\n  "workbench.list.smoothScrolling": false,\n  "terminal.integrated.smoothScrolling": false,\n  "editor.cursorBlinking": "solid",\n  "git.autorefresh": false\n}' > /defaults/settings.json

RUN echo "#!/bin/bash" > /defaults/startwm.sh && \
    echo "mkdir -p /config/data/User" >> /defaults/startwm.sh && \
    echo "if [ ! -f /config/data/User/settings.json ]; then cp /defaults/settings.json /config/data/User/settings.json; fi" >> /defaults/startwm.sh && \
    if [ "$DESKTOP_ENV" = "kiosk" ]; then \
        echo "exec /usr/bin/openbox-session" >> /defaults/startwm.sh; \
        mkdir -p /etc/xdg/openbox && \
        echo "antigravity --no-sandbox --disable-dev-shm-usage --ignore-gpu-blocklist --enable-gpu-rasterization --enable-zero-copy --disable-smooth-scrolling --start-maximized &" > /etc/xdg/openbox/autostart && \
        chmod +x /etc/xdg/openbox/autostart; \
    else \
        echo "exec /usr/bin/startxfce4" >> /defaults/startwm.sh; \
    fi && \
    chmod +x /defaults/startwm.sh

RUN rm -f /defaults/autostart && \
    mkdir -p /defaults/autostart && \
    printf "[Desktop Entry]\nType=Application\nName=Antigravity\nExec=antigravity --no-sandbox --enable-gpu-rasterization --enable-zero-copy --ignore-gpu-blocklist\n" > /defaults/autostart/antigravity.desktop && \
    printf "[Desktop Entry]\nType=Application\nName=Antigravity\nExec=antigravity --no-sandbox --enable-gpu-rasterization --enable-zero-copy --ignore-gpu-blocklist\nIcon=antigravity\nCategories=Development;IDE;\n" > /usr/share/applications/antigravity.desktop

# Ports and Volumes
EXPOSE 3000 3001
VOLUME [/config]

# Entrypoint
ENTRYPOINT ["/init"]
```

---
*Audit completed on 2025-12-29.*
