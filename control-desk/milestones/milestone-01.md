---
id: M-2026-001
title: Frontend-API Integration & Small Business Fashion Expansion
state: Approved
owner: Loom & Logic
risk_level: Medium
created: 2026-12-01
---

# Milestone 1: Frontend-API Integration & Small Business Fashion Expansion

## 1. Mission
Connect `indigoarthub.github.io` frontend with the `indigo-api` FastAPI backend, establish the STS Control Desk, and expand platform support to include small-business fashion designers and tailors (native African wears) with profile onboarding and Google Business Profile guidance.

## 2. Current State — Observe
- Static frontend currently displays hardcoded masterpieces and artisans in HTML.
- `indigo-api` backend is fully functional with public endpoints, admin authentication, SQLite persistence, and test suite passing (`33 passed`).
- Control Desk foundation missing in `indigoarthub.github.io`.

## 3. Problem — Understand
The static frontend operates independently of the local API, preventing real-time dynamic inventory updates, admin management, and digital onboarding for small-business fashion artisans.

## 4. Goal and Scope
- Establish `control-desk/` structure and documentation records.
- Wire up frontend gallery scripts to consume `/pieces` and `/categories` from `indigo-api`.
- Update admin dashboard to manage draft/published artworks and image uploads securely.
- Extend artisan/product categories to support native African fashion and tailors alongside fine art.

## 5. Out of Scope
- Production cloud deployment.
- Automated payment gateway integrations (relying on direct WhatsApp commissioning).

## 6. Risks
- CORS or API endpoint mismatch between frontend and backend.
- Scope expansion into payment processing prematurely.

## 7. Acceptance Criteria
- Control Desk files (`README.md`, `schema.md`, milestone, approval, verification records) are in place.
- Frontend successfully renders artworks retrieved from `indigo-api`.
- Admin authentication and piece management function correctly.

## 8. Human Approval
- Status: Granted (`approval-01.md`)
- Date: 2026-12-01
