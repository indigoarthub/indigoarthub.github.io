---
id: M-2026-007
title: Automated Frontend E2E Testing
state: Proposed
owner: Loom & Logic
risk_level: Low
created: 2026-12-01
---

# Milestone 7: Automated Frontend E2E Testing

## 1. Mission
Introduce automated end-to-end (E2E) testing for `indigoarthub.github.io` to ensure robust verification of frontend functionality, including gallery loading, multi-currency pricing persistence, and admin dashboard workflows.

## 2. Current State — Observe
- `indigoarthub.github.io` is a high-performance static frontend interacting with `indigo-api`.
- Verification relies on manual testing and Control Desk verification records.

## 3. Problem — Understand
As the platform expands to include multi-currency switching, artisanal taxonomies, and unified admin dashboard controls, automated E2E tests are needed to prevent regressions.

## 4. Goal and Scope
- Initialize a Node test environment or Python-based test runner (e.g., Playwright / test scripts).
- Add automated test scripts covering core frontend interactions.
- Record Milestone 7 in the STS Control Desk (`milestones/milestone-07.md`, `approvals/approval-07.md`, `evidence/verification-07.md`).

## 5. Out of Scope
- Backend deployment changes.

## 6. Risks & Controls
- **Risk:** Complex browser driver installation on Termux.  
  *Control:* Use lightweight static testing or standard assertions with headless browser test drivers (e.g., Playwright or Python unittest with HTTP requests and DOM parsing).

## 7. Acceptance Criteria
- Automated test script successfully runs and verifies frontend components.
- Control Desk records established.
