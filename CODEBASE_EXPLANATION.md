# Panda Boosting Website - Codebase Explanation

This document provides a high-level overview of the Panda Boosting Website's architecture, key files, and development patterns. It is intended to serve as a context provider for developers or AI assistants working on this project.

## 🚀 Project Overview
*   **Framework:** Angular 19 (Standalone Components).
*   **State Management:** Angular Signals and Computed State.
*   **Styling:** Vanilla CSS (Modular).
*   **Deployment:** Automated via GitHub Actions (`.github/workflows/deploy.yml`).

## 🏗️ Core Architecture & "Source of Truth"
The project follows a **data-driven UI** pattern. Most of the site's content is detached from the templates and managed in centralized TypeScript files.

### 1. Global Site Copy (`src/constants/site.constants.ts`)
This is the **primary source of truth**. Every piece of text, URL, social link, and core service tier (summary) lives here. 
*   **Why:** Allows for rapid text updates without touching HTML templates.
*   **Rule:** Never hardcode text in components. Always check this file first.

### 2. Service Catalog (`src/app/data/services.catalog.ts`)
This file defines the technical specifications for every service offered.
*   **Structure:** Uses `ServiceSection` and `ServiceTierPrice` interfaces.
*   **Features:** Links specific tiers to gear screenshots, defines login vs. remote (Parsec) pricing, and manages mandatory requirements.

## 📂 File System Map

### `/src/app`
*   `app.ts`: Root component. Uses `<app-navbar />` and `<router-outlet />`.
*   `app.routes.ts`: Defines navigation (Home, Services, About, Reviews, FAQ). Uses lazy loading for performance.
*   `components/`: Shared UI elements like the `Navbar` and `FaqSection`.
*   `pages/`: The primary views of the application (Home, Services, etc.).

### `/src/constants`
*   `site.constants.ts`: Global copy, URLs, and basic service tiers.
*   `faq.constants.ts`: List of questions and answers for the FAQ page.

### `/public`
*   `images/`: Contains all gear setup screenshots and branding assets. 
*   **Usage:** Referencing these images is done via string paths in the `SERVICES_CATALOG`.

## 🛠️ Key Functionalities

### 1. Dynamic Pricing Logic
The `ServicesComponent` (found in `src/app/pages/services/`) dynamically calculates pricing based on the selected mode (Login or Remote). It consumes the `SERVICES_CATALOG` data to render "Gear & Tiers" modals.

### 2. Review Filtering
The `ReviewsComponent` (`src/app/pages/reviews/`) utilizes Angular Signals to filter vouches between "All", "Sythe", and "Discord" sources.

### 3. SEO & Branding
Branding constants like `BRAND_NAME` are used consistently across the app to ensure uniformity.

## 📝 Development Guidelines (from GEMINI.md)
*   **Signal-Based State:** Always prefer `signal()` and `computed()` for local and shared state.
*   **No Hardcoding:** If you need to add a new section or change a price, do it in the constants/data files.
*   **Verification:** After any edit, run `ng build` to ensure the project still compiles correctly.
*   **Imports:** Use clean, explicit imports for standalone components.
