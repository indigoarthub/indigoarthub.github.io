---
id: M-2026-006
title: Production Environment Mapping & Unified Admin UI
state: Approved
owner: Loom & Logic
risk_level: Medium
created: 2026-12-01
---

# Milestone 6: Production Environment Mapping & Unified Admin UI

## 1. Mission
Establish environment configuration mapping for production hosting and connect the frontend admin dashboard UI (`pages/dashboard.html` and `pages/login.html`) to live `indigo-api` admin endpoints for secure draft moderation, status publishing, and image uploads.

## 2. Current State — Observe
- Public gallery fetches published pieces dynamically (`js/gallery-loader.js`), falling back to static markup.
- Admin authentication script (`js/admin-auth.js`) and dashboard script (`js/admin-dashboard.js`) exist but require clean runtime configuration and robust UI bindings.

## 3. Problem — Understand
Administrators need an intuitive in-browser control interface to authenticate, inspect drafts, publish/unpublish items, and upload media files without manual API curl commands.

## 4. Goal and Scope
- Implement runtime API base URL detection (`js/config.js` or shared helper) supporting both local development (`http://127.0.0.1:8000`) and production deployment URLs.
- Wire up `pages/login.html` and `pages/dashboard.html` with robust error handling, token validation in `sessionStorage`, and interactive management controls.
- Record Milestone 6 in the STS Control Desk.

## 5. Out of Scope
- External payment gateway integration.

## 6. Risks & Controls
- **Risk:** Token leakage or unauthorized administrative write actions.  
  *Control:* Secure token handling via `sessionStorage`, Bearer token headers on all write/admin requests, and failure-closed authentication responses.

## 7. Acceptance Criteria
- Admin login validates successfully against `indigo-api`.
- Dashboard renders drafts and published pieces dynamically.
- Status updates and image uploads function directly via the UI.
- Control Desk records established.

## 8. Human Approval
- Status: Granted (`approval-06.md`)
- Date: 2026-12-01
