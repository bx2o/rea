---
name: capability-boundary-recorder
description: Verify tool availability with an actual command, record the absence as LIMITATION with evidence, and name the resolution step instead of assuming capability. Use whenever a task depends on external tooling.
---

# Capability Boundary Recorder

## Purpose
Turn "we probably can't" into an auditable, evidence-graded boundary.

## Steps
1. Run `command -v <tool>` (or an HTTP probe) for each capability the task presumes.
2. Record command + exit/status + output as `SEEN`.
3. If absent, emit a `LIMITATION` entry with: capability, boundary type (missing binary / login-gated API / no browser), and workaround.
4. Emit an `UNKNOWN` entry for each downstream claim that needs the capability, with a named resolution step.
5. Never treat the boundary as a blocker to *other* work; metadata and non-gated work continue.
6. Re-run the check before any upgrade; stale boundary claims are contradictions.

## Verified example
`command -v yt-dlp ffmpeg` → absent; `api/timedtext` → 200/0 bytes; InnerTube player → `LOGIN_REQUIRED`. Therefore speech/code/frames are UNKNOWN for 1,880 links, while titles and thumbnails are SEEN.
