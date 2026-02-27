# Royersford Community Foundation Website Project

## Overview
We are building the main homepage for the **Royersford Community Foundation (RCF)**, a 501(c)(3) non-profit organization. 
The goal is to create a highly premium, ultra-modern, and advanced React Single Page Application (SPA) that acts as the digital hub representing the three pillars of the foundation.

## Core Pillars
As outlined in `context.md`, the foundation supports:
1.  **Community Events**: Supporting local parades, seasonal celebrations, festivals, and gatherings that bring residents together.
2.  **Civic Improvements**: Enhancing public spaces, parks, and community infrastructure to strengthen the physical character of the borough.
3.  **Publicly Accessible Art**: Promoting art exhibitions, installations, and cultural programming accessible to all members of the community.

## Technical Architecture & Requirements
1.  **Framework:** React + Vite (`npx create-vite@latest website --template react`).
2.  **Routing:** React Router (`react-router-dom`).
    *   `/` -> The main foundation homepage.
    *   `/art` -> A redirect component that automatically sends the user exactly to `https://d2jrud1xn7maj1.cloudfront.net/` (The existing Royersford Community Art Center website).
3.  **Styling:** Vanilla High-End CSS (NO Tailwind). We want complete control to build a breathtaking, custom design system.
4.  **Icons:** `lucide-react` for clean, scalable, modern vector icons.

## Design Aesthetic (The "Vibe")
*   **Target Look & Feel:** The design must NOT look like a basic template. It needs to be competitive with award-winning contemporary web applications (Awwwards style). It should feel expensive, trustworthy, and extremely professional.
*   **Spacing:** Heavy use of negative space. Clean, breathable layouts with large padding/margins to let elements stand out.
*   **Typography:** Sharp, legible, and large sans-serif typography (e.g., Inter, Plus Jakarta Sans, Outfit, or similar geometric fonts from Google Fonts). Bold headings, highly legible body text.
*   **Imagery Style (Placeholders):** Use cinematic, high-contrast, authentic-feeling placeholder imagery for community gatherings or main streets, not cheesy stock photos.
*   **Interactions:** UI elements must feel crisp and interactive. Include smooth, premium hover effects (`transition: all 0.3s ease;`) and subtle transform effects (e.g., `translateY`) on interactive cards and buttons.
*   **Layout:** An asymmetrical or sleek grid layout for highlighting the three pillars using minimal cards with subtle drop shadows and delicate borders.

## Color Palette Status
*   **Logo Context:** We have a new logo that features Navy Blue, Forest Green, and Gold.
*   **Current State:** **WE HAVE NOT FINALIZED THE COLOR PALETTE.** The user explicitly rejected the use of "Gold" as an accent color.
*   **Objective:** We need Claude to analyze the remaining logo colors (Navy Blue, Forest Green) and propose a set of breathtaking, high-end theme/color palette recommendations that feel "advanced" and appropriate for a modern civic foundation.

## Logo File
*   A transparent logo file is located at: `images/logo.png`
