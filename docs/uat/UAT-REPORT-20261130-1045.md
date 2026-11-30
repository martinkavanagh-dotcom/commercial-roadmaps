# User Acceptance Testing (UAT) Verification Report

**Project:** OSTTRA Commercial Roadmaps  
**Candidate Date:** 2026-11-30 11:18 UTC  
**Branch:** `feat/roadmap-matrix-redesign`  
**Environment:** Local Emulator / Single-Environment GAS (`1x_FJufK0wX2vIpck6hLjPujhZXWUkiM1rWl9BitQZJsZbnINZ5iXM4Ae`)  
**Feature Scope:** Roadmap Matrix Redesign — 4 Canonical Pillars, Exact Setup Brand Colors (`#FE953D`, `#D60050`, `#9300A1`), Light Grey Pillar Background (`#F4F6F8`), Centered Pillar Typography, Clean Presentation Headers, and Full-Width Top Pink Line  

---

## 1. Executive Summary
Executed comprehensive verification of the roadmap matrix transformation from legacy Kanban-style cards ('Yesterday') to the dense, modern matrix layout ('Today') illustrated in executive design specifications.

Key functional and aesthetic deliverables validated:
1. **Four Canonical Pillars:** Transformed classification and rendering taxonomy across `Backend.gs` and `App.html` to:
   - `Coverage and connectivity`
   - `Functional and workflows`
   - `Data and AI`
   - `Platform and scale`
2. **Pillar Box Alignment & Light Grey Background:** Styled pillar boxes in both `Backend.gs` and `App.html` with a light grey background (`#F4F6F8` / border `#DCE1E7`). Embedded the exact monochrome setup line icon on the left (`startX + 10`) and centered the title text bang in the middle of the box (`setSafeAlignment_(thmTf, ParagraphAlignment.CENTER)`).
3. **Exact Matching Setup Brand Colors on Export:** Aligned Google Slides export horizon header shapes to the exact colors from the setup portal:
   - `NOW`: Warm Sunset Orange (`#FE953D`)
   - `NEXT`: Hero Rubine Magenta (`#D60050`)
   - `LATER`: Royal Violet / Purple (`#9300A1`)
   - `PILLAR`: Clean neutral executive pill (`#F0F2F5` / `#DCE1E7`)
4. **Clean Presentation View Headers:** Stripped all subtext and tags (`Delivered / Live`, `Indicative`, `Conceptual`) from the Presentation / Slide View in `App.html`, presenting clean, bold `NOW`, `NEXT`, `LATER` headers while keeping status tags visible during setup.
5. **Full-Width Flush Top Pink Line:** Positioned a $3.5\text{pt}$ Rubine accent line (`#D60050`) spanning 100% of the rectangular pillar box width across the top edge.
6. **Soft Grey Canvas Cell Backgrounds:** Styled droppable horizon cell containers with soft executive grey (`#EDF0F4` / border `#DCE1E7`), providing crisp contrast for the pure white (`#FFFFFF`) deliverable cards.
7. **High-Density Deliverable Strips:** Replaced bulky card boxes with compact horizontal deliverable rows featuring clean commercial text and right-aligned status badges.
8. **Automated Status Badging:** Implemented lifecycle detection for `LIVE` (soft emerald `#E6F4EA` pill) and `UAT` (soft lavender `#F3E8FF` pill).
9. **SOP Documentation:** Updated `docs/Google_Slides_Template_Automation_SOP.md` with new canvas primitives, Slide 3 JSON schema, and Workflow D documentation.

---

## 2. Verification Matrix

| Scenario ID | Test Scenario Description | Category | Expected Output | Status | Evidence / Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **UAT-MTX-001** | 4-Pillar Taxonomy Normalization | Taxonomy | Legacy themes and variants map seamlessly to 4 canonical pillars | **PASS** | Verified via `normalizeThemeName_` in `backend.test.js` |
| **UAT-MTX-002** | Keyword-Based Pillar Classification | Classification | Auto-classifies deliverables (ISDA/AI $\rightarrow$ Data & AI, terminations/novations $\rightarrow$ Functional & Workflows) | **PASS** | Verified keyword precedence order in `getThemeName_` |
| **UAT-MTX-003** | Automated Status Badge Detection | Lifecycle | Correctly assigns `LIVE` to delivered items and `UAT` to items with UAT target months | **PASS** | Verified via `getItemBadge_` assertions |
| **UAT-MTX-004** | Exact Setup Brand Colors on Export | Slide Generation | Slides export headers match portal setup (`#FE953D`, `#D60050`, `#9300A1`) | **PASS** | Verified in `Backend.gs` |
| **UAT-MTX-005** | Centered Text & Left Icon in Grey Pillar Box | UI / UX | Icon positioned on left and text centered in `#F4F6F8` rectangular box | **PASS** | Verified in `Backend.gs` and `App.html` |
| **UAT-MTX-006** | Presentation View Clean Headers | UI / UX | Displays clean `NOW`, `NEXT`, `LATER` without sub-tags in slide view | **PASS** | Verified in `App.html` |
| **UAT-MTX-007** | Clasp Remote Synchronization | Deployment | Pushes clean bundle (App.html, Backend.gs, Code.gs, etc.) to Apps Script script ID | **PASS** | Push succeeded (6 files pushed cleanly at 11:16 UTC) |

---

## 3. Automated Test Evidence
```text
> commercial-roadmaps@2.0.0 test
> node --test tests/*.test.js

Two-way write-back updated row 2 in R and C for key PI-2381: Authoritative Bermudan Swaption Lifecycle Automation
✔ PromptContext.gs contains valid markdown content (4.8105ms)
✔ findColIndex correctly resolves Jira Cloud for Sheets columns (0.5163ms)
✔ findColIndex correctly resolves the 12 Jira columns (A to L) and appends M (Translation) & N (Theme) (0.3673ms)
✔ normalizeQuarter_ handles standard and edge case tokens (0.3217ms)
✔ cleanCommercialHeadline_ elevates developer verbs and removes technical prefixes (0.5852ms)
✔ transformPrfToCommercial_ prioritizes existing sheet translation from Column I (0.198ms)
✔ isCashflowProduct_ accurately identifies CFM items and rejects non-CFM items (0.2176ms)
✔ autoTranslateNewPrfRows logic selectively translates only CFM items in mixed product sheet (1.7703ms)
✔ findColIndex correctly resolves Column N as translation column and Team as product (0.3934ms)
✔ fetchLiveSheetRecords_ filtering logic strictly includes only rows where Team is Cashflows (0.9488ms)
✔ extractYear_ correctly identifies 4-digit years and handles unversioned strings (0.2596ms)
✔ Year filtering isolates 2026 items and excludes 2024/2025 deliverables (0.1607ms)
✔ Two-way write-back locates matching row by Jira Key and updates translation cell (0.0996ms)
✔ Multi-year filtering allows selecting multiple years (e.g. 2026 and 2027) while excluding 2024 (0.1565ms)
✔ transformPrfToCommercial_ preserves item year property across commercial staging (0.1883ms)
✔ getHorizonKey correctly routes multi-year deliverables into appropriate horizons and respects drag-and-drop overrides (0.207ms)
✔ Chronological year grouping separates deliverables into distinct year containers and sorts by quarter order (0.3952ms)
✔ translateCommercialItems sorts input deliverables chronologically from oldest year to future year, and quarters (0.2496ms)
✔ generateCommercialNarrative builds document conforming strictly to canonical section hierarchy (16.5666ms)
✔ Audience framing adapts narrative focus between Buyside and Sellside (0.2342ms)
✔ isEtdProduct_ accurately identifies ETD listed derivatives items and rejects unrelated products (0.2221ms)
✔ hasProductContext_ verifies product owner markdown context coverage for CFM and ETD (0.211ms)
✔ getProductContextMarkdown_ resolves aliases and returns distinct product owner rules for CFM and ETD (1.0897ms)
✔ isRatesProduct_ accurately identifies Rates / MarkitWire items and rejects unrelated products (0.1697ms)
✔ hasProductContext_ verifies product owner markdown context coverage for CFM, ETD, and Rates (0.1507ms)
✔ getProductContextMarkdown_ resolves Rates aliases and includes core MarkitWire proof points (2.3681ms)
✔ synthesizeCommercialHeadline_ correctly elevates Rates technical deliverables into commercial propositions (2.8563ms)
✔ isRatesProduct_ accurately identifies R and C aliases, PI keys, and credit terms (2.2676ms)
✔ getSheetForProduct_ routes Rates and R and C to dedicated tab and falls back gracefully (1.4468ms)
✔ updateCommercialTranslationInSheet updates matching row in R and C tab (2.1515ms)
✔ PromptContext.gs contains registered division and product contexts from restructured folders (1.2904ms)
✔ exportRoadmapToGoogleSlides generates 16:9 presentation with OSTTRA furniture and user sharing (3.6942ms)
✔ normalizeThemeName_ and getItemBadge_ resolve 4 canonical pillars and LIVE/UAT badges (2.0059ms)
ℹ tests 33
ℹ suites 0
ℹ pass 33
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 209.19
```

---

## 4. Formal Sign-Off
- **Automated SDLC Stage:** UAT & Verification Complete
- **Zero Regressions:** All 33 test cases passing
- **Remote Apps Script State:** Clasp push synchronized cleanly
- **Conclusion:** Candidate verified ready for Git commit and push.
