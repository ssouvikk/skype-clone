# Project Charter — Skype Clone (Web + Mobile)

## Vision

A secure, low-latency messaging and calling platform with web-first delivery and RN mobile parity.

## Objectives

- Deliver MVP: Auth, 1:1 chat, presence, 1:1 WebRTC calls, attachments.
- Observable, secure-by-default, scalable foundation for SFU group calls.

## Success Metrics (MVP)

- D1 call success rate ≥ 95% in staging.
- P50 message delivery < 300ms (intra-region).
- Crash-free sessions ≥ 99.5% (web).

## Stakeholders & Roles

- Product Owner: ...
- Tech Lead (FE): ...
- Tech Lead (BE): ...
- DevOps: ...
- QA: ...

## Risks & Mitigations

- NAT traversal → managed TURN + short-lived creds.
- Media quality → metrics, ICE fallback, device controls.

## Timeline (high level)

- Sprints 0–2: scaffolds, auth, shared types.
- Sprints 3–7: chat + P2P calls hardened.
