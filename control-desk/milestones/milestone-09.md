---
id: M-2026-009
title: Backend-Integrated Artisan Registration & Authentication
state: Approved
owner: Loom & Logic
risk_level: Medium
created: 2026-12-02
---

# Milestone 9: Backend-Integrated Artisan Registration & Authentication

## 1. Mission
Connect frontend artisan registration (`pages/register.html`) and login flows directly to live database-backed authentication endpoints in `indigo-api`, replacing static mock redirects with secure backend user account creation and session management.

## 2. Current State — Observe
- Registration form (`pages/register.html`) currently performs a client-side mock redirect to `welcome.html`.
- Login requires a static local administrator Bearer token.

## 3. Problem — Understand
Artisans need real account creation, secure password hashing, and persistent authentication to manage their profiles and artwork submissions securely.

## 4. Goal and Scope
- **Backend (`indigo-api`):** Implement SQLite tables/models for artisans, `POST /auth/register`, and `POST /auth/login` endpoints with secure password hashing.
- **Frontend (`indigoarthub.github.io`):** Wire `pages/register.html` to backend registration API with robust error feedback.
- **Control Desk:** Establish Milestone 9 records (`milestone-09.md`, `approval-09.md`, `verification-09.md`).

## 5. Out of Scope
- Multi-Factor Authentication (MFA) and third-party OAuth providers.
- Advanced profile management UI.

## 6. Risks & Controls
- **Risk:** Plaintext password storage or weak hashing.  
  *Control:* Use secure password hashing standards (e.g. `passlib` / `bcrypt` or standard library hashing with salt).

## 7. Acceptance Criteria
- `POST /auth/register` creates artisan accounts and prevents duplicate emails.
- `POST /auth/login` verifies credentials and returns session tokens.
- Frontend registration form communicates with `indigo-api`.
- Control Desk records established.
