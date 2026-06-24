# Mehul Kamble | Premium Data Analyst Portfolio Implementation Plan

This plan outlines the creation of a high-fidelity, visually stunning, and interactive portfolio for Mehul Kamble, a Data Science B.Tech graduate and Data Analyst. The design will be modern, immersive, and responsive, featuring dark/light modes, micro-animations, and interactive data visualization widgets to showcase analytical expertise.

## User Review Required

> [!IMPORTANT]
> **Key Interactive Features Proposed**:
> 1. **SQL Fraud Detection Terminal**: A live simulation showing how raw banking transaction data is queried to isolate fraudulent activity (related to the *Banking Transaction Fraud Detection* project).
> 2. **Interactive K-Means Customer Clustering**: A visual demonstration tool where the user can initialize data points, run clustering iterations, and see data segment in real-time (related to the *Customer Segmentation & Insights Analysis* project).
> 3. **Interactive Skill Performance Chart**: A custom SVG-based interactive chart displaying GPA, skill competencies, and tool proficiency.
> 4. **Certificate Showcase**: A modal gallery listing all certificates found in the `./Certificates` folder (Deloitte, LinkedIn Certifications).

## Proposed Changes

We will divide the codebase into four clean files at the root of the workspace:
1. `index.html` - Semantic markup, layout structure, and SEO tags.
2. `styles.css` - Global design system, glassmorphism, responsive styles, animations, and variables.
3. `script.js` - Dynamic interactions, theme switching, scrolling behavior, and custom animation hooks.
4. `simulations.js` - JavaScript code logic for the SQL simulator and K-Means clustering interactive widgets.

---

### Root Workspace

#### [NEW] [index.html](file:///c:/Users/hp/OneDrive/Desktop/Porfolio/index.html)
- Main HTML entry point.
- Set up SEO tags, Google Fonts, and FontAwesome icons (using CDN for modern SVG icons).
- Section structure:
  - **Header/Nav**: Floating glassmorphic navigation bar with theme toggle.
  - **Hero**: Catchy headings, animated terminal effect, social links, resume/cert download CTA, and profile photo using `Photo/self.jpg`.
  - **About**: Brief intro, professional metrics summary grid.
  - **Skills**: Categorized interactive skill cards with hover effects.
  - **Interactive Demos**: Tabbed dashboard containing the K-Means and SQL Fraud Detection interactive visualizers.
  - **Experience & Projects**: Combined visual timeline showing achievements, project details, and results.
  - **Certificates**: Interactive carousel linking directly to the PDF files in `./Certificates/`.
  - **Contact**: Sleek glassmorphic card with form and contact info (+91 9270240707, mehulkamble25@gmail.com).

#### [NEW] [styles.css](file:///c:/Users/hp/OneDrive/Desktop/Porfolio/styles.css)
- Premium dark mode theme by default, with light mode transition.
- Color variables using HSL:
  - Primary (Indigo): `hsl(262, 83%, 58%)`
  - Secondary (Cyan): `hsl(180, 100%, 38%)`
  - Background (Dark): `hsl(222, 47%, 11%)`
  - Cards: `rgba(30, 41, 59, 0.7)` with `backdrop-filter: blur(12px)`
- Keyframe animations for slide-ins, glow pulses, terminal writing, and particle drift.
- Layout using CSS Grid and Flexbox for mobile responsiveness.

#### [NEW] [script.js](file:///c:/Users/hp/OneDrive/Desktop/Porfolio/script.js)
- Handle light/dark mode state and local storage.
- Navigation links active states and mobile menu toggle.
- Scroll-based animation triggers using `IntersectionObserver`.
- Contact form submissions or redirect handlers.
- Modal controller for reading PDF certificates.

#### [NEW] [simulations.js](file:///c:/Users/hp/OneDrive/Desktop/Porfolio/simulations.js)
- **SQL Simulator logic**:
    - Pre-populated transaction dataset (10 records).
    - Text editor showing a default SQL query that matches the *Fraud Detection* parameters.
    - "Run Query" button that simulates the query execution, showing syntax-highlighted code and filtering the visual table with a processing delay and sound effects (if appropriate) or clean animation indicators.
- **K-Means Cluster engine**:
    - Canvas-based chart showing customer segments.
    - Buttons: "Generate Data Points", "Run One Iteration", "Reset Centroids".
    - Animates the movement of centroids and coloring of dots to show real-time clustering.

## Verification Plan

### Automated/Local Tests
- Verify loading speed, CSS validator checks, and HTML semantic validation.
- Test responsive layout on multiple simulated screen sizes (desktop, tablet, mobile).

### Manual Verification
- Test interactive SQL Simulator (does it filter correctly and show the visual SQL logic?).
- Test K-Means visualizer (do points assign correctly to clusters? do centroids adjust?).
- Verify PDF download links work correctly for:
  - `./Certificates/Deloitte. Certificate.pdf`
  - `./Certificates/Linkedin Certificate.pdf`
  - `./Certificates/Linkedin Content and Creative Design.pdf`
  - `./Certificates/Linkedin Marketing Fundamental Lab Certificate.pdf`
  - `./Certificates/Linkedin Marketing Strategy Lab Certificate.pdf`
- Verify profile photo `./Photo/self.jpg` loads correctly.
