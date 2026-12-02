---
id: M-2026-008
title: Local Production Hardening & Offline-First Resilience (PWA)
state: Approved
owner: Loom & Logic
risk_level: Low
created: 2026-12-01
---

# Milestone 8: Local Production Hardening & Offline-First Resilience (PWA)

## 1. Mission
Harden `indigoarthub.github.io` for local production use on mobile and desktop without incurring cloud hosting costs by implementing Progressive Web App (PWA) capabilities (Service Worker caching, Web App Manifest), offline-first fallback handling, and robust local backup utilities.

## 2. Current State — Observe
- Static frontend communicates with local FastAPI backend (`indigo-api`).
- When offline or when the backend is stopped, dynamic calls need graceful fallback behavior.
- PWA manifest and service worker are not yet configured.

## 3. Problem — Understand
Artisans and collectors accessing Indigo Art Hub locally or in low-connectivity environments need installability, offline asset caching, and resilient fallback states.

## 4. Goal and Scope
- Create a Web App Manifest (`manifest.json`) and Service Worker (`sw.js`) for offline caching and home screen installability.
- Enhance frontend loader scripts (`js/gallery-loader.js`) with offline caching / fallback support.
- Establish Control Desk Milestone 8 records (`milestone-08.md`, `approval-08.md`, `verification-08.md`).

## 5. Out of Scope
- Paid cloud deployments.

## 6. Risks & Controls
- **Risk:** Stale cached data persisting indefinitely.  
  *Control:* Implement smart network-first or cache-falling-back-to-static strategies in the service worker.

## 7. Acceptance Criteria
- Web App Manifest and Service Worker implemented and registered.
- Offline graceful degradation tested.
- Control Desk records established.
