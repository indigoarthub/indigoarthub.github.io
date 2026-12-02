# indigoarthub.github.io
🏺 Indigo Art Hub | A Loom & Logic Production
Heritage Craftsmanship & Small Business Empowerment. Deployed Locally & Globally.

Indigo Art Hub is the flagship digital gallery of the Loom & Logic agency. It is a high-performance, mobile-first architectural bridge designed to connect the master artisans, fashion designers, and traditional tailors of Osogbo, Nigeria, with the global market and local map discoverability.

By blending ancient Adire, Batik, and tailoring traditions with modern digital logic and STS Controlled AI Engineering, we ensure that West African heritage isn't just preserved—it's premiered.

## ✨ Recent Architectural & Platform Upgrades

1. **Frontend-API Integration:**
   - Dynamic connection to the local FastAPI backend (`indigo-api`) for real-time artwork retrieval (`/pieces`, `/categories`) with graceful fallback to static markup.
   - Secure Administrator Dashboard supporting draft/published moderation and image file uploads.

2. **STS Control Desk:**
   - Evidence-backed control surface (`control-desk/`) tracking milestones, approvals, and verification records in adherence to STS Controlled AI Engineering principles.

3. **Small Business & Fashion Artisans Extension:**
   - Expanded platform support for authentic Yoruba textile taxonomy: **Adire Eleko** (cassava starch-resist indigo), **Monochrome Batik** (single-color wax-resist), and **Multi-Color Adire-Batik** fusion.
   - Bespoke Commissioning support enabling collectors to commission artists for custom native wears (Men's Agbada, Women's Bubu, Kids) or re-creations of sold pieces.
   - Dedicated Small Business Guide (`pages/small-business-guide.html`) providing step-by-step instructions for Google Business Profile (GBP) registration and local map visibility.

4. **Multi-Gender, Kids Fashion, Multi-Currency Pricing & Gap Closure (Milestone 5):**
   - Gallery filters supporting Adire Eleko, Monochrome Batik, Multi-Color Adire-Batik, Men, Women, Kids, Agbada, Bubu, and Bespoke Couture.
   - Dynamic currency converter (`js/currency.js`) supporting NGN (₦), USD ($), EUR (€), and GBP (£) with automatic persistence via `localStorage`.
   - Backend API seed alignment (`indigo-api`) with out-of-the-box bespoke fashion items and 100% passing test suite.

5. **Production Environment Mapping & Unified Admin UI (Milestone 6):**
   - Environment base URL detection supporting local and production deployment targets.
   - Unified admin dashboard (`pages/dashboard.html`) integrated with live `indigo-api` endpoints for draft creation, image uploads, and instant publish/unpublish status toggles.
   - STS Control Desk evidence-backed tracking (`milestone-06.md`, `approval-06.md`, `verification-06.md`).

6. **Automated Frontend Testing (Milestone 7):**
   - Automated test suite (`tests/test_frontend.py`) verifying core HTML file existence, JSON taxonomy validity (`artisans.json`), page structure, and JavaScript syntax checking (`node --check`).
   - 100% passing test execution (`pytest`).

7. **Local Production Hardening & Offline-First Resilience (Milestone 8):**
   - Progressive Web App (PWA) support with Web App Manifest (`manifest.json`) and Service Worker (`sw.js`) for offline asset caching and mobile installability.
   - Offline fallback handling and automated verification (5/5 tests passing).

8. **Backend-Integrated Artisan Registration & Authentication (Milestone 9):**
   - Database-backed artisan registration (`POST /auth/register`) and login (`POST /auth/login`) with secure PBKDF2 password hashing in `indigo-api`.
   - Frontend registration form (`pages/register.html`) integrated with live backend authentication endpoints and session management.

## 🏺 Premium User Experience
- **The Gold Preloader:** A custom loading spinner providing brand feedback while assets load.
- **Smooth-Scroll Navigation:** Global scroll-behavior for gliding transitions between gallery sections.
- **Immersive Design:** Dynamic UI reflecting the rich texture of Yoruba artistry and fashion.

## 🛠️ Project Structure
- `index.html`: Main Entry & Branding
- `css/style.css`: Master Design System (Loom & Logic Brand Variables)
- `js/script.js` & `js/gallery-loader.js`: Interactive Gallery & Dynamic API Logic
- `pages/small-business-guide.html`: Small Business & Google Business Profile Guide
- `control-desk/`: Evidence-backed milestones and approvals
- `artisans.json`: Master artisans & fashion tailor directory

## 📩 The Loom & Logic Forge
Indigo Art Hub is maintained by Loom & Logic, a digital agency weaving heritage into high-performance code.
- Business Email: [loomlogic3@gmail.com]
- WhatsApp: +234 905 825 9924
- Based in: Osogbo, Osun State, Nigeria

<p align="center"><i>© 2026 Loom & Logic. Weaving the Future of African Craft.</i></p>
