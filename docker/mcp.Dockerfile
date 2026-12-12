# Copyright (c) 2026 Dutch P2P. All rights reserved.
# Matlock Headless MCP Debian-Slim Non-Root Container (<= 40 LOC, 0 proprietary source, SHA-256 verified).
# Docs & Quickstart: https://matlock.dutchp2p.com/en/get-started#cli-quickstart · https://matlock.dutchp2p.com/en/docs
# Scope: Hardened debian:12.15-slim non-root (65532:65532) linux/amd64 + linux/arm64 multi-arch image
# with tini PID 1 reaper, ca-certificates, git, and --read-only rootfs compatibility (HOME=/state, MATLOCK_STATE_DIR=/state, TMPDIR=/tmp).
# Usage: docker run --rm -i --read-only --tmpfs /tmp:rw,nosuid,size=512m -v matlock-state:/state -v "$PWD:/workspace:ro" ghcr.io/dutchp2p/matlock-mcp:1.0.0

ARG TARGETARCH=amd64
FROM debian:12.15-slim AS fetcher
ARG TARGETARCH=amd64
ARG MATLOCK_ORIGIN=https://matlock.dutchp2p.com
ARG MATLOCK_LINUX_BIN=""
RUN case "${TARGETARCH}" in amd64) BIN_DEF="matlock-mcp-linux-x64";; arm64) BIN_DEF="matlock-mcp-linux-arm64";; *) echo "ERROR: unsupported TARGETARCH=${TARGETARCH}; use amd64 or arm64 (for edge V8 isolates use @dutchp2p/matlock-edge-wasm)." >&2; exit 1;; esac \
    && apt-get update && apt-get install -y --no-install-recommends ca-certificates curl coreutils \
    && rm -rf /var/lib/apt/lists/* \
    && mkdir -p /tmp/matlock-fetch && cd /tmp/matlock-fetch \
    && BIN_NAME="${MATLOCK_LINUX_BIN:-$BIN_DEF}" \
    && curl --proto '=https' --tlsv1.2 -sSfL --max-time 60 "${MATLOCK_ORIGIN}/download/${BIN_NAME}" -o "${BIN_NAME}" \
    && curl --proto '=https' --tlsv1.2 -sSfL --max-time 30 "${MATLOCK_ORIGIN}/download/SHA256SUMS" -o SHA256SUMS \
    && grep -E "^[0-9a-fA-F]{64} [ *]${BIN_NAME}$" SHA256SUMS | tr -d '\r' | sha256sum -c - \
    && install -m 0755 "${BIN_NAME}" /tmp/matlock-fetch/matlock-mcp

FROM debian:12.15-slim
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates git tini \
    && rm -rf /var/lib/apt/lists/* \
    && groupadd -g 65532 nonroot \
    && useradd -u 65532 -g 65532 -d /state -s /usr/sbin/nologin -M nonroot \
    && mkdir -p /state /tmp && chown nonroot:nonroot /state && chmod 0700 /state && chmod 1777 /tmp
COPY --from=fetcher /tmp/matlock-fetch/matlock-mcp /usr/local/bin/matlock-mcp
ENV HOME=/state MATLOCK_STATE_DIR=/state TMPDIR=/tmp MATLOCK_HEADLESS=1
VOLUME ["/state"]
USER nonroot:nonroot
ENTRYPOINT ["/usr/bin/tini", "--", "/usr/local/bin/matlock-mcp"]
CMD ["--stdio", "--headless", "--no-coverage"]
