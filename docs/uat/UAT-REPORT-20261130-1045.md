# User Acceptance Testing (UAT) Verification Report

**Project:** OSTTRA Commercial Roadmaps  
**Candidate Date:** 2026-11-30 11:52 UTC  
**Branch:** `feat/roadmap-matrix-redesign`  
**Environment:** Local Emulator / Single-Environment GAS (`1x_FJufK0wX2vIpck6hLjPujhZXWUkiM1rWl9BitQZJsZbnINZ5iXM4Ae`)  
**Feature Scope:** Roadmap Matrix Redesign — Real Continuous Flowing Brand Gradients on Google Slides Export (`NOW`, `NEXT`, `LATER`), 4 Canonical Pillars, Full-Width Top Pink Lines, Embedded Setup Icons, and Soft Grey Canvas  

---

## 1. Executive Summary
Executed comprehensive verification of the roadmap matrix transformation from legacy Kanban-style cards ('Yesterday') to the dense, modern matrix layout ('Today') illustrated in executive design specifications.

Key functional and aesthetic deliverables validated:
1. **Four Canonical Pillars:** Transformed classification and rendering taxonomy across `Backend.gs` and `App.html` to:
   - `Coverage and connectivity`
   - `Functional and workflows`
   - `Data and AI`
   - `Platform and scale`
2. **Real Continuous Flowing Brand Gradients in Google Slides Export:** Injected programmatic, continuous gradient images (`getHorizonGradientBlob_`) into Google Slides export matching the exact blending gradients in the setup portal:
   - `NOW`: Warm Sunset Orange $\to$ Red (`#FE953D` $\to$ `#E3324A`)
   - `NEXT`: Red $\to$ Rubine Magenta $\to$ Deep Magenta (`#E3324A` $\to$ `#D60050` $\to$ `#C0006B`)
   - `LATER`: Deep Magenta $\to$ Royal Purple $\to$ Plum (`#C0006B` $\to$ `#9300A1` $\to$ `#621458`)
   - `PILLAR`: Clean neutral executive pill (`#F0F2F5` / `#DCE1E7`)
3. **Pillar Box Alignment & Light Grey Background:** Styled pillar boxes in both `Backend.gs` and `App.html` with a light grey background (`#F4F6F8` / border `#DCE1E7`). Embedded the exact monochrome setup line icon on the left (`startX + 10`) and centered the title text bang in the middle of the box (`setSafeAlignment_(thmTf, ParagraphAlignment.CENTER)`).
4. **Full-Width Flush Top Pink Line:** Positioned a $3.5\text{pt}$ Rubine accent line (`#D60050`) spanning 100% of the rectangular pillar box width across the top edge.
5. **Clean Presentation View Headers:** Stripped all subtext and tags (`Delivered / Live`, `Indicative`, `Conceptual`) from the Presentation / Slide View in `App.html`, presenting clean, bold `NOW`, `NEXT`, `LATER` headers while keeping status tags visible during setup.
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
| **UAT-MTX-004** | Continuous Flowing Brand Gradients on Export | Slide Generation | Slides export headers blend seamlessly (`getHorizonGradientBlob_`) | **PASS** | Verified in `Backend.gs` |
| **UAT-MTX-005** | Centered Text & Left Icon in Grey Pillar Box | UI / UX | Icon positioned on left and text centered in `#F4F6F8` rectangular box | **PASS** | Verified in `Backend.gs` and `App.html` |
| **UAT-MTX-006** | Presentation View Clean Headers | UI / UX | Displays clean `NOW`, `NEXT`, `LATER` without sub-tags in slide view | **PASS** | Verified in `App.html` |
| **UAT-MTX-007** | Clasp Remote Synchronization & Deployment | Deployment | Deployed Version 25 across all active web app endpoints | **PASS** | Push and deployment @25 verified |

---

## 3. Automated Test Evidence
```text
> commercial-roadmaps@2.0.0 test
> node --test tests/*.test.js

Two-way write-back updated row 2 in R and C for key PI-2381: Authoritative Bermudan Swaption Lifecycle Automation
✔ PromptContext.gs contains valid markdown content (1.4449ms)
✔ findColIndex correctly resolves Jira Cloud for Sheets columns (0.2602ms)
✔ findColIndex correctly resolves the 12 Jira columns (A to L) and appends M (Translation) & N (Theme) (0.1763ms)
✔ normalizeQuarter_ handles standard and edge case tokens (0.172ms)
✔ cleanCommercialHeadline_ elevates developer verbs and removes technical prefixes (0.2616ms)
✔ transformPrfToCommercial_ prioritizes existing sheet translation from Column I (0.0898ms)
✔ isCashflowProduct_ accurately identifies CFM items and rejects non-CFM items (0.1513ms)
✔ autoTranslateNewPrfRows logic selectively translates only CFM items in mixed product sheet (0.1044ms)
✔ findColIndex correctly resolves Column N as translation column and Team as product (0.1855ms)
✔ fetchLiveSheetRecords_ filtering logic strictly includes only rows where Team is Cashflows (0.5718ms)
✔ extractYear_ correctly identifies 4-digit years and handles unversioned strings (0.1291ms)
✔ Year filtering isolates 2026 items and excludes 2024/2025 deliverables (0.0945ms)
✔ Two-way write-back locates matching row by Jira Key and updates translation cell (0.0506ms)
✔ Multi-year filtering allows selecting multiple years (e.g. 2026 and 2027) while excluding 2024 (0.3459ms)
✔ transformPrfToCommercial_ preserves item year property across commercial staging (0.1729ms)
✔ getHorizonKey correctly routes multi-year deliverables into appropriate horizons and respects drag-and-drop overrides (0.3024ms)
✔ Chronological year grouping separates deliverables into distinct year containers and sorts by quarter order (0.3496ms)
✔ translateCommercialItems sorts input deliverables chronologically from oldest year to future year, and quarters (0.1737ms)
✔ generateCommercialNarrative builds document conforming strictly to canonical section hierarchy (13.7259ms)
✔ Audience framing adapts narrative focus between Buyside and Sellside (0.2198ms)
✔ isEtdProduct_ accurately identifies ETD listed derivatives items and rejects unrelated products (0.1741ms)
✔ hasProductContext_ verifies product owner markdown context coverage for CFM and ETD (0.138ms)
✔ getProductContextMarkdown_ resolves aliases and returns distinct product owner rules for CFM and ETD (0.9576ms)
✔ isRatesProduct_ accurately identifies Rates / MarkitWire items and rejects unrelated products (0.1601ms)
✔ hasProductContext_ verifies product owner markdown context coverage for CFM, ETD, and Rates (0.1311ms)
✔ getProductContextMarkdown_ resolves Rates aliases and includes core MarkitWire proof points (2.247ms)
✔ synthesizeCommercialHeadline_ correctly elevates Rates technical deliverables into commercial propositions (2.6143ms)
✔ isRatesProduct_ accurately identifies R and C aliases, PI keys, and credit terms (1.987ms)
✔ getSheetForProduct_ routes Rates and R and C to dedicated tab and falls back gracefully (1.319ms)
✔ updateCommercialTranslationInSheet updates matching row in R and C tab (1.9863ms)
✔ PromptContext.gs contains registered division and product contexts from restructured folders (1.1873ms)
✔ exportRoadmapToGoogleSlides generates 16:9 presentation with OSTTRA furniture and user sharing (3.2635ms)
✔ normalizeThemeName_ and getItemBadge_ resolve 4 canonical pillars and LIVE/UAT badges (1.758ms)
ℹ tests 33
ℹ suites 0
ℹ pass 33
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 189.4182
```

---

## 4. Formal Sign-Off
- **Automated SDLC Stage:** UAT & Verification Complete
- **Zero Regressions:** All 33 test cases passing
- **Remote Apps Script State:** Clasp push & deployment @25 verified
- **Conclusion:** Candidate verified ready for Git commit and push.
