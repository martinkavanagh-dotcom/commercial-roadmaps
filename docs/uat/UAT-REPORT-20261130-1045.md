# User Acceptance Testing (UAT) Verification Report

**Project:** OSTTRA Commercial Roadmaps  
**Candidate Date:** 2026-11-30 11:12 UTC  
**Branch:** `feat/roadmap-matrix-redesign`  
**Environment:** Local Emulator / Single-Environment GAS (`1x_FJufK0wX2vIpck6hLjPujhZXWUkiM1rWl9BitQZJsZbnINZ5iXM4Ae`)  
**Feature Scope:** Roadmap Matrix Redesign — 4 Canonical Pillars, Brand-Colored Horizon Headers (`NOW`, `NEXT`, `LATER`), Full-Width Top Pink Line on Rectangular Pillar Box, Embedded Setup Line Icons, Soft Grey Canvas Backgrounds, High-Density Strips, and LIVE/UAT Badges  

---

## 1. Executive Summary
Executed comprehensive verification of the roadmap matrix transformation from legacy Kanban-style cards ('Yesterday') to the dense, modern matrix layout ('Today') illustrated in executive design specifications.

Key functional and aesthetic deliverables validated:
1. **Four Canonical Pillars:** Transformed classification and rendering taxonomy across `Backend.gs` and `App.html` to:
   - `Coverage and connectivity`
   - `Functional and workflows`
   - `Data and AI`
   - `Platform and scale`
2. **Crisp Rectangular Pillar Boxes & Full-Width Top Pink Lines:** Replaced curved circular pillar shapes with clean, professional rectangular boxes (`RECTANGLE`) in both `Backend.gs` and `App.html`. The pinkish Rubine accent line ($h=3.5\text{pt}$, `#D60050`) spans 100% of the box width across the top edge, sitting completely flush with zero overhang or gaps.
3. **Exact Clean Setup Icons in Slides Export:** Replaced consumer emojis with the exact clean monochrome line-art icons from the setup portal (`getPillarIconBlob_`), embedded directly into Google Slides alongside the pillar titles.
4. **Brand-Colored NOW, NEXT, LATER Headers:** Styled horizon column headers with rich OSTTRA brand fills:
   - `NOW`: Warm Sunset Red (`#E34A4C` / `linear-gradient(90deg, #FE953D 0%, #E3324A 100%)`)
   - `NEXT`: Hero Rubine Magenta (`#D60050` / `linear-gradient(90deg, #E3324A 0%, #D60050 50%, #C0006B 100%)`)
   - `LATER`: Deep Violet / Plum (`#8B2E8B` / `linear-gradient(90deg, #C0006B 0%, #9300A1 50%, #621458 100%)`)
   - `PILLAR`: Clean neutral executive pill (`#F0F2F5` / `#DCE1E7`)
5. **Soft Grey Canvas Cell Backgrounds:** Styled droppable horizon cell containers with soft executive grey (`#EDF0F4` / border `#DCE1E7`), providing crisp contrast for the pure white (`#FFFFFF`) deliverable cards.
6. **High-Density Deliverable Strips:** Replaced bulky card boxes with compact horizontal deliverable rows featuring clean commercial text and right-aligned status badges.
7. **Automated Status Badging:** Implemented lifecycle detection for `LIVE` (soft emerald `#E6F4EA` pill) and `UAT` (soft lavender `#F3E8FF` pill).
8. **Google Slides Export Engine (`Backend.gs`):** Dynamic multi-slide or unified single-slide rendering with content-weighted row heights, brand header pills, flush top pink lines, monochrome icons, and automated user account sharing.
9. **SOP Documentation:** Updated `docs/Google_Slides_Template_Automation_SOP.md` with new canvas primitives, Slide 3 JSON schema, and Workflow D documentation.

---

## 2. Verification Matrix

| Scenario ID | Test Scenario Description | Category | Expected Output | Status | Evidence / Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **UAT-MTX-001** | 4-Pillar Taxonomy Normalization | Taxonomy | Legacy themes and variants map seamlessly to 4 canonical pillars | **PASS** | Verified via `normalizeThemeName_` in `backend.test.js` |
| **UAT-MTX-002** | Keyword-Based Pillar Classification | Classification | Auto-classifies deliverables (ISDA/AI $\rightarrow$ Data & AI, terminations/novations $\rightarrow$ Functional & Workflows) | **PASS** | Verified keyword precedence order in `getThemeName_` |
| **UAT-MTX-003** | Automated Status Badge Detection | Lifecycle | Correctly assigns `LIVE` to delivered items and `UAT` to items with UAT target months | **PASS** | Verified via `getItemBadge_` assertions |
| **UAT-MTX-004** | Google Slides 4-Column Horizon Matrix | Slide Generation | Builds 16:9 canvas with `PILLAR`, `NOW`, `NEXT`, `LATER` and brand-colored header pills | **PASS** | Verified header shapes and text boxes in `backend.test.js` |
| **UAT-MTX-005** | Full-Width Top Pink Line on Rectangular Box | UI / UX | Spans 100% width across top of rectangular pillar box with flush corners | **PASS** | Verified in `Backend.gs` and `App.html` |
| **UAT-MTX-006** | Embedded Monochrome Setup Icons | Slide Generation | Inserts clean monochrome PNG icons matching setup portal via `slide.insertImage` | **PASS** | Verified `insertedImages.length >= 1` in `backend.test.js` |
| **UAT-MTX-007** | Clasp Remote Synchronization | Deployment | Pushes clean bundle (App.html, Backend.gs, Code.gs, etc.) to Apps Script script ID | **PASS** | Push succeeded (6 files pushed cleanly at 11:11 UTC) |

---

## 3. Automated Test Evidence
```text
> commercial-roadmaps@2.0.0 test
> node --test tests/*.test.js

Two-way write-back updated row 2 in R and C for key PI-2381: Authoritative Bermudan Swaption Lifecycle Automation
✔ PromptContext.gs contains valid markdown content (3.7633ms)
✔ findColIndex correctly resolves Jira Cloud for Sheets columns (1.4105ms)
✔ findColIndex correctly resolves the 12 Jira columns (A to L) and appends M (Translation) & N (Theme) (0.668ms)
✔ normalizeQuarter_ handles standard and edge case tokens (0.8276ms)
✔ cleanCommercialHeadline_ elevates developer verbs and removes technical prefixes (0.282ms)
✔ transformPrfToCommercial_ prioritizes existing sheet translation from Column I (0.107ms)
✔ isCashflowProduct_ accurately identifies CFM items and rejects non-CFM items (0.888ms)
✔ autoTranslateNewPrfRows logic selectively translates only CFM items in mixed product sheet (0.1486ms)
✔ findColIndex correctly resolves Column N as translation column and Team as product (0.3059ms)
✔ fetchLiveSheetRecords_ filtering logic strictly includes only rows where Team is Cashflows (0.63ms)
✔ extractYear_ correctly identifies 4-digit years and handles unversioned strings (0.1457ms)
✔ Year filtering isolates 2026 items and excludes 2024/2025 deliverables (0.0821ms)
✔ Two-way write-back locates matching row by Jira Key and updates translation cell (0.0474ms)
✔ Multi-year filtering allows selecting multiple years (e.g. 2026 and 2027) while excluding 2024 (0.0791ms)
✔ transformPrfToCommercial_ preserves item year property across commercial staging (0.0943ms)
✔ getHorizonKey correctly routes multi-year deliverables into appropriate horizons and respects drag-and-drop overrides (0.128ms)
✔ Chronological year grouping separates deliverables into distinct year containers and sorts by quarter order (0.1835ms)
✔ translateCommercialItems sorts input deliverables chronologically from oldest year to future year, and quarters (0.1195ms)
✔ generateCommercialNarrative builds document conforming strictly to canonical section hierarchy (11.6874ms)
✔ Audience framing adapts narrative focus between Buyside and Sellside (0.1539ms)
✔ isEtdProduct_ accurately identifies ETD listed derivatives items and rejects unrelated products (0.1016ms)
✔ hasProductContext_ verifies product owner markdown context coverage for CFM and ETD (0.0753ms)
✔ getProductContextMarkdown_ resolves aliases and returns distinct product owner rules for CFM and ETD (0.7134ms)
✔ isRatesProduct_ accurately identifies Rates / MarkitWire items and rejects unrelated products (0.1273ms)
✔ hasProductContext_ verifies product owner markdown context coverage for CFM, ETD, and Rates (0.1021ms)
✔ getProductContextMarkdown_ resolves Rates aliases and includes core MarkitWire proof points (1.7718ms)
✔ synthesizeCommercialHeadline_ correctly elevates Rates technical deliverables into commercial propositions (1.7955ms)
✔ isRatesProduct_ accurately identifies R and C aliases, PI keys, and credit terms (0.8973ms)
✔ getSheetForProduct_ routes Rates and R and C to dedicated tab and falls back gracefully (0.8375ms)
✔ updateCommercialTranslationInSheet updates matching row in R and C tab (1.3383ms)
✔ PromptContext.gs contains registered division and product contexts from restructured folders (0.9289ms)
✔ exportRoadmapToGoogleSlides generates 16:9 presentation with OSTTRA furniture and user sharing (2.3363ms)
✔ normalizeThemeName_ and getItemBadge_ resolve 4 canonical pillars and LIVE/UAT badges (0.8446ms)
ℹ tests 33
ℹ suites 0
ℹ pass 33
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 147.6381
```

---

## 4. Formal Sign-Off
- **Automated SDLC Stage:** UAT & Verification Complete
- **Zero Regressions:** All 33 test cases passing
- **Remote Apps Script State:** Clasp push synchronized cleanly
- **Conclusion:** Candidate verified ready for Git commit and push.
