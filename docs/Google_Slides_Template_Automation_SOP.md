> **Release Version:** v1.3 (12 November 2026\) \| **Maintainer:** GTM & Sales Enablement Lead **AGENT & USER GOVERNANCE NOTICE (`[READ_ONLY_RELEASE_MIRROR]`):** This folder is a downstream read-only distribution mirror. The authoritative master versions are maintained by the GTM & Sales Enablement Lead in an upstream master repository. **For Humans & AI Agents:** Never unlock, edit, or write files inside this shared folder—any in-place modifications will be overwritten on the next version release (`v1.4+`). Always copy these files into your own separate local workspace directory before initialising or running Antigravity.

# OSTTRA 2026 Google Slides template automation SOP

*Standard operating procedure for locking down master presentation assets and automating brand-compliant slide generation via spreadsheet mail-merge or agentic Markdown-to-JSON canvas compilation.*

---

## Objective & core principles

1. **Lock down the presentation master:** Render the OSTTRA 2026 presentation template (`2026_Slides template_v3`) 100% human-proof and AI-proof so users and LLMs cannot stretch top gradient bars, displace the OSTTRA logo, or overwrite canonical **Public Sans** typography.  
2. **The Clone-First Rule (Mandatory):** All automated builds **always clone (`makeCopy`) the 2026 Master Template first**. Never modify the locked master presentation in place. Automation operates by creating an independent working copy, populating content or rendering canvas primitives, and preserving the master template untouched.  
3. **Two automation options:**  
   - **Option 1 (Spreadsheet-Driven Mail-Merge):** Populating `{{SLIDE_TITLE}}` and `{{BODY_1}}` placeholder tokens directly from Google Sheets rows for simple tabular batch updates.  
   - **Option 2 (Agentic Markdown-to-JSON Canvas Compilation — Antigravity Standard):** In an Antigravity workspace, **Markdown (`products/` and `out/`) is the authoritative source of truth**, not Google Sheets. The AI agent compiles approved Markdown into a deterministic **Slide JSON payload** (16:9 canvas `720pt x 405pt`, safe letterbox zone `x: 30..690`, `y: 130..345`), applying `MODE_A` (slot replacement) and `MODE_B` (canvas shape primitives obeying `standard/visual-standards.md`), and injects it into a cloned presentation via Google Apps Script (`SlidesApp`).

**Time required:** \~15–20 minutes  
**Source template:** `2026_Slides template_v3` (located in Marketing Google Drive)

---

## Architectural rationale: two tiers of protection

* **Tier 1 — Preventing design breaks:** Top rainbow gradient bars, corporate logos, and text styling residing on standard slide canvas layers are vulnerable to accidental distortion or font resets (e.g. defaulting to Arial upon pasting). Locking these static graphic primitives inside the **Theme Builder** ("The Vault") renders headers and footers unclickable and enforces **Public Sans** across all text insertion points.  
* **Tier 2 — Eliminating manual copy-pasting:** Generic AI slide generation tools synthesise off-brand, unaligned layouts. Structured automation ensures that all slide copy originates from governed upstream data—either structured rows in Google Sheets or verified markdown in the GTM Knowledge Hub in Antigravity—and populates pre-calibrated slots or deterministic vector shapes.

---

## Step 1: Establish dual template copies (1 minute)

The raw master deck contains brand guidelines and usable layouts. Separate the guidance handbook from the operational compilation template:

1. Open `2026_Slides template_v3` in Google Slides.  
2. Click **File \> Make a copy \> Entire presentation** and name it:  
   `OSTTRA 2026 Presentation Guidelines (READ-ONLY RULEBOOK)`  
   *(Retain this file as an unmodified reference handbook).*  
3. Return to `2026_Slides template_v3` and click **File \> Make a copy \> Entire presentation** again. Name this second copy:  
   `OSTTRA 2026 Master Template (LOCKED WORKING FILE)`  
   *(All subsequent automation and master theme edits are conducted in this file).*

---

## Step 2: Render immutable slide wallpaper (2 minutes)

Convert clickable header gradient bars and footer lockups into an immutable background wallpaper:

1. Inside `OSTTRA 2026 Master Template (LOCKED WORKING FILE)`, navigate to a clean content slide (e.g. Slide 5 or Slide 19 — *One column text*).  
2. Delete the placeholder text boxes in the slide canvas (`SECTION NAME`, `Slide title goes here`, `A short supporting subtitle`, `Content goes here`).  
3. Delete the temporary slide number placeholder in the lower corner so the dynamic page number field can occupy that position later.  
4. Verify the slide surface: the canvas should be completely empty except for the top gradient bar, the bottom-left OSTTRA logo, and the bottom-right copyright notice (`© 2026 OSTTRA GROUP | PRIVATE & CONFIDENTIAL`).  
5. Click **File \> Download \> PNG image (.png, current slide)** to save the high-resolution background asset locally.  
6. Use **Ctrl+Z** (Windows) or **Cmd+Z** (macOS) to restore the deleted text boxes.

---

## Step 3: Secure wallpaper and typography in the Theme Builder (5 minutes)

1. In the top navigation bar, select **Slide \> Edit theme** to open the Theme Builder canvas.  
2. In the left slide list, select the overarching root layout at the top (labelled **Theme**).  
3. If loose gradient bars, logos, or copyright notices exist as individual shapes on the root master or child layouts, select and delete them to prevent visual duplication. *(Do not delete the dynamic `<#>` slide number box).*  
4. With the root **Theme** layout selected, click **Background** in the toolbar.  
5. Beside **Image**, click **Choose image**, upload the PNG wallpaper downloaded in Step 2, and click **Done**.  
6. Verify the master text placeholders on the root Theme slide to ensure default styling adheres strictly to OSTTRA brand standards:  
   - **Title frame:** Font: Public Sans \| Weight: Bold \| Size: 23 pt \| Colour: `#0C0C0C` (N100)  
   - **Body text (Level 1):** Font: Public Sans \| Weight: Normal \| Size: 11 pt (range 8–18 pt) \| Colour: `#212222` (N90)  
   - **Slide number frame (`<#>`):** Font: Public Sans \| Weight: Normal \| Size: 7 pt \| Colour: `#6B7077` (N70)  
7. Click **Colors** in the toolbar (paint palette icon) and verify the 10 canonical theme slots:  
   - **Text and background 1 (Dark 1):** `#0C0C0C`  
   - **Text and background 2 (Light 1):** `#FFFFFF`  
   - **Text and background 3 (Dark 2):** `#212222`  
   - **Text and background 4 (Light 2):** `#F7F7F9`  
   - **Accent 1 (Rubine 600):** `#D60050`  
   - **Accent 2 (Violet 900):** `#55005E`  
   - **Accent 3 (Violet 700):** `#9300A1`  
   - **Accent 4 (Teal 700):** `#2A818E`  
   - **Accent 5 (Sapphire 700):** `#04557D`  
   - **Accent 6 (Slate 700):** `#696C7B`  
8. Close the Theme Builder.

---

## Step 4: Prune instruction slides via container-bound Apps Script (2 minutes)

Automatically prune informational handbook slides from `OSTTRA 2026 Master Template (LOCKED WORKING FILE)`:

1. Select **Extensions \> Apps Script** in Google Slides.  
2. Replace any boilerplate script with the following function:

```js
function cleanOsttraTemplate() {
  var pres = SlidesApp.getActivePresentation();
  var slides = pres.getSlides();

  var guidelineKeywords = [
    "A SHORT, PRACTICAL GUIDE",
    "ANATOMY OF A SLIDE",
    "PUBLIC SANS FOR HEADERS",
    "COLOURS AND THEME - FOR WHITE BACKGROUNDS",
    "COLOUR PALETTE: NEUTRALS",
    "CHART COLOURS - FOR WHITE BACKGROUNDS",
    "GIVE THE PAGE ROOM TO BREATHE",
    "COLOUR IS AN ACCENT, NOT A BACKDROP",
    "TABLE STYLING",
    "CHART GUIDELINES",
    "USE THE OSTTRA SHEETS TEMPLATE"
  ];

  // Traverse in reverse order to preserve indexing during deletion
  for (var i = slides.length - 1; i >= 0; i--) {
    var slideText = "";
    var shapes = slides[i].getShapes();
    for (var j = 0; j < shapes.length; j++) {
      if (shapes[j].getText()) {
        slideText += shapes[j].getText().asString().toUpperCase() + " ";
      }
    }

    for (var k = 0; k < guidelineKeywords.length; k++) {
      if (slideText.indexOf(guidelineKeywords[k]) !== -1) {
        slides[i].remove();
        break;
      }
    }
  }
}
```

3. Save and click **Run**. Authorise script permissions if prompted. All instructional slides will be purged, leaving only usable presentation layouts.

---

## Step 5: Option 1 — Spreadsheet-driven placeholder mail-merge (5 minutes)

Use this method when non-technical team members maintain slide copy in Google Sheets and require batch slide generation.

### Part A: Embed placeholder tags into slide layouts

1. Open `OSTTRA 2026 Master Template (LOCKED WORKING FILE)` and select core functional layouts (e.g. Title Slide, One Column Text, Three Categories, Stat Callouts).  
2. Insert double curly-bracket tags in the respective text frames:  
   - Eyebrow: `{{EYEBROW}}` *(Note: ALL CAPS, no leading slash per house style)*  
   - Title: `{{SLIDE_TITLE}}`  
   - Subtitle: `{{SUBTITLE}}`  
   - Body & data nodes: `{{BODY_1}}`, `{{STAT_1}}`, `{{STAT_2}}`  
3. Note the Google Slides Presentation ID from the browser URL (the character string between `/d/` and `/edit`).

### Part B: Connect Google Sheets to the slide compiler

1. In your working Google Sheet, create a tab named `Slide_Generator`.  
2. Configure two columns:  
   - **Column A (Tag):** Key tokens (`{{EYEBROW}}`, `{{SLIDE_TITLE}}`, `{{SUBTITLE}}`, `{{BODY_1}}`, etc.).  
   - **Column B (Content):** Target copy generated or synthesised for each token.  
3. Open **Extensions \> Apps Script** from the Google Sheet and insert the following automation script (replacing `PASTE_YOUR_TEMPLATE_SLIDE_ID_HERE` with your template ID):

```js
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('OSTTRA Slides')
    .addItem('Generate Brand-Compliant Deck', 'generateOsttraDeck')
    .addToUi();
}

function generateOsttraDeck() {
  var templateId = 'PASTE_YOUR_TEMPLATE_SLIDE_ID_HERE';
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Slide_Generator');
  var data = sheet.getDataRange().getValues();

  // 1. Mandatory: Clone the locked OSTTRA Master Template first
  var newFile = DriveApp.getFileById(templateId).makeCopy('OSTTRA Generated Deck - ' + new Date().toLocaleDateString());
  var pres = SlidesApp.openById(newFile.getId());

  // 2. Replace tokens while preserving Public Sans formatting
  for (var i = 1; i < data.length; i++) {
    var tag = data[i][0];
    var content = data[i][1];
    if (tag && content !== "") {
      pres.replaceAllText(tag, content);
    }
  }

  // 3. Refresh linked Google Sheets charts
  var slides = pres.getSlides();
  for (var s = 0; s < slides.length; s++) {
    var charts = slides[s].getSheetsCharts();
    for (var c = 0; c < charts.length; c++) {
      charts[c].refresh();
    }
  }

  pres.saveAndClose();
  SpreadsheetApp.getUi().alert('Deck generation complete:\n' + newFile.getUrl());
}
```

4. Save the project and refresh the Google Sheet. A new menu item (**OSTTRA Slides \> Generate Brand-Compliant Deck**) will appear in the top interface.

---

## Step 6: Option 2 — Agentic Markdown-to-JSON canvas compilation (Antigravity standard)

This is the canonical operating standard for Antigravity workspaces. In this mode, **Markdown files (`products/*.md` and `out/*.md`) are the authoritative source of truth**, not Google Sheets.

The agent translates structured markdown content into a deterministic **Slide JSON payload**, validates geometric physics and negative space locally, and injects the resulting objects into a cloned master template using Google Apps Script (`SlidesApp`).

### Geometric canvas coordinate system & safe zones

All slides render on a 16:9 widescreen canvas (`720pt` width $\times$ `405pt` height):

```
(0, 0) ──────────────────────────────────────────────────────── (720, 0)
│   TOP GRADIENT STRIP (Locked Wallpaper: y: 0..8)                      │
│   EYEBROW (Public Sans Medium 7pt: y: 40, x: 30..690)                │
│   TITLE (Public Sans Bold 23pt: y: 58, x: 30..690)                   │
│   SUBTITLE (Public Sans Semi Bold 12pt: y: 92, x: 30..690)           │
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   SAFE LETTERBOX CANVAS ZONE (Mode B Diagram Shapes)                 │
│   x: 30 pt .. 690 pt (Usable Width: 660 pt)                          │
│   y: 130 pt .. 345 pt (Usable Height: 215 pt)                        │
│                                                                      │
├──────────────────────────────────────────────────────────────────────┤
│   FOOTER LOCKUP: OSTTRA Logo & Copyright (Locked Wallpaper: y: 380)  │
(0, 405) ──────────────────────────────────────────────────── (720, 405)
```

> \[\!IMPORTANT\] **Why the Letterbox Guardrail is Essential:** Left to themselves, LLMs lack spatial awareness and will draw shapes over the top gradient strip, collide with the slide title/subtitle ($y < 130\text{pt}$), or cover the bottom OSTTRA logo and copyright footer ($y > 345\text{pt}$). By restricting the AI strictly to the central "letterbox" coordinate band ($y = 130\text{..}345\text{pt}$) while locking headers and footers into the slide master, it is mathematically impossible for the AI to mess up or cover page furniture.

### The two slide operating modes

1. **`MODE_A` (Slot Replacement):**  
   - Used for Cover slides (`LAYOUT_COVER_EXTERNAL`) and Disclaimer slides (`LAYOUT_DISCLAIMER`).  
   - The script clones the seed slide and performs direct text token substitution (`{{COVER_TITLE}}`, `{{COVER_SUBTITLE}}`, `{{MONTH_YYYY}}`).  
2. **`MODE_B` (Letterbox Canvas Shapes):**  
   - Used for all content, workflow, roadmap, and capability slides (`LAYOUT_CONTENT_FRAME`).  
   - Replaces header slots (`{{EYEBROW}}`, `{{TITLE}}`, `{{SUBTITLE}}`), then clears any residual body placeholders and draws programmatic `canvas_shapes` primitives strictly inside the safe zone ($x\in [30,690]$, $y\in [130,345]$).

### Canonical visual primitives (`canvas_shapes`)

All primitives strictly observe the Law of Visual Signifiers (`standard/visual-standards.md`):

- `CARD_ACCENT_TOP`: Container card with a 3pt top brand accent line (`accent_color`, `#F7F7F9` background, 8pt body text).  
- `CARD_WHITE`: Neutral white container card with `#D1D1D4` border.  
- `STAGE_HEADER`: Horizontal workflow phase pill (`01. Intake`, `02. Enrichment`) indicating sequence progression.  
- `MATRIX_NODE`: Compact rectangular node ($h \approx 40\text{--}58\text{pt}$) for data feeds, CSV baselines, or telemetry sources.  
- `CONNECTOR`: Explicit directional arrow (`x1, y1` to `x2, y2`, `color: "#6B7077"`, `arrow: "RIGHT"` or `"UP"`).  
- `PILLAR_HEADER`: Left-hand pillar cell ($w = 135\text{pt}$, $h \approx 58\text{pt}$) containing the pillar icon glyph (`◈`, `❖`, `✦`, `⬡`), canonical pillar title, and a Rubine horizontal underline accent line ($h = 2\text{pt}$, `#CA0F61`) dynamically anchored to the bottom of the pillar cell.  
- `HORIZON_HEADER`: Minimalist text header (`PILLAR`, `NOW`, `NEXT`, `LATER`) in Public Sans 8pt bold (`#4A5057`) bounded by a subtle divider line (`#E2E8F0`).  
- `DELIVERABLE_STRIP`: High-density horizontal deliverable bar ($h = 18\text{--}24\text{pt}$, white background `#FFFFFF`, border `#D1D1D4`, rounded corners) containing translated commercial text with right-aligned status badges.  
- `STATUS_BADGE`: Micro status badge pill ($w = 28\text{--}32\text{pt}$, $h = 12\text{--}14\text{pt}$):
  - `LIVE`: Soft emerald background (`#E6F4EA`), dark green text (`#137333`, Public Sans 6pt Bold).
  - `UAT`: Soft lavender background (`#F3E8FF`), purple text (`#6B21A8`, Public Sans 6pt Bold).

### Horizon Header Brand Gradients & Colour Governance

The three time horizons (`NOW`, `NEXT`, `LATER`) represent a continuous forward timeline and are governed by OSTTRA's signature flowing spectrum:

#### 1. Web Portal & Interactive HTML Gradients (`App.html`)
The interactive matrix and in-app presentation preview utilize CSS linear gradients that flow continuously across the three columns:
- **`NOW` (Immediate / In-Flight):**  
  `linear-gradient(90deg, #FE953D 0%, #E3324A 100%)`  
  *Warm Sunset Ochre/Orange transitioning into Coral Red.*
- **`NEXT` (Near-Term Priority):**  
  `linear-gradient(90deg, #E3324A 0%, #D60050 50%, #C0006B 100%)`  
  *Coral Red transitioning through Hero Rubine Magenta into Deep Magenta.*
- **`LATER` (Strategic Horizons):**  
  `linear-gradient(90deg, #C0006B 0%, #9300A1 100%)`  
  *Deep Magenta transitioning into Royal Violet / Purple.*

#### 2. Google Slides Programmatic Canvas Compilation (`Backend.gs`)
Because Google Apps Script's `SlidesApp` API does not support programmatic gradient fills via code (only `setSolidFill`), attempting to inject raster image gradients results in bilinear blurriness and misaligned text.

To ensure **100% vector sharpness**, zero blur, and perfectly centered typography on any screen or zoom level:
- Google Slides export renders native vector shapes (`roundRectType`) colored with the primary anchor tones:
  - **`NOW`:** `#FE953D` *(Warm Sunset Orange / Ochre)*
  - **`NEXT`:** `#D60050` *(Hero Rubine Magenta)*
  - **`LATER`:** `#9300A1` *(Royal Violet)*
  - **`PILLAR`:** `#F0F2F5` *(Executive Neutral Pill with `#DCE1E7` border)*
- Text is inserted natively on the shape's text frame (`colHeader.getText().setText('NOW')`), guaranteeing **dead-center vertical and horizontal alignment** in pure **Public Sans** bold white typography (`#FFFFFF`).
- For designers creating locked Master Templates in Google Slides, native vector gradients can be configured directly inside the Theme Builder using the color stops above.

### Zero-ID canonical Slide JSON schema

Antigravity agents generate presentations adhering to the following schema:

```json
{
  "deck_title": "Commercial Roadmaps & Governance Workflow",
  "slides": [
    {
      "slide_index": 1,
      "layout_id": "LAYOUT_COVER_EXTERNAL",
      "mode": "MODE_A",
      "slots": {
        "{{COVER_TITLE}}": "Customer-facing roadmaps",
        "{{COVER_SUBTITLE}}": "Six-step governance and compilation pipeline",
        "{{MONTH_YYYY}}": "NOVEMBER 2026"
      },
      "speaker_notes": "Opening executive briefing on roadmap governance and automated delivery."
    },
    {
      "slide_index": 2,
      "layout_id": "LAYOUT_CONTENT_FRAME",
      "mode": "MODE_B",
      "slots": {
        "{{EYEBROW}}": "ROADMAP GOVERNANCE",
        "{{TITLE}}": "Six-step workflow from Jira to client slides",
        "{{SUBTITLE}}": "Separating internal technical baselines from governed external QBR roadmaps"
      },
      "canvas_shapes": [
        {
          "token": "STAGE_HEADER",
          "id": "stage_hdr_1",
          "x": 30,
          "y": 134,
          "w": 150,
          "h": 22,
          "title": "PHASE 1: INGESTION",
          "accent_color": "#212322"
        },
        {
          "token": "CARD_ACCENT_TOP",
          "id": "card_action_1",
          "x": 30,
          "y": 162,
          "w": 150,
          "h": 110,
          "title": "01. Telemetry harvest",
          "body": "Harvest PRF telemetry from Jira and external client intake channels into immutable sheets.",
          "accent_color": "#212322"
        },
        {
          "token": "CONNECTOR",
          "id": "conn_1_2",
          "x1": 180,
          "y1": 217,
          "x2": 198,
          "y2": 217,
          "color": "#6B7077",
          "arrow": "RIGHT"
        },
        {
          "token": "STAGE_HEADER",
          "id": "stage_hdr_2",
          "x": 198,
          "y": 134,
          "w": 150,
          "h": 22,
          "title": "PHASE 2: ENRICHMENT",
          "accent_color": "#D60050"
        },
        {
          "token": "CARD_ACCENT_TOP",
          "id": "card_action_2",
          "x": 198,
          "y": 162,
          "w": 150,
          "h": 110,
          "title": "02. Plain-English filter",
          "body": "Enrich raw tickets with Confluence notes; filter internal plumbing and RTB bug fixes.",
          "accent_color": "#D60050"
        },
        {
          "token": "MATRIX_NODE",
          "id": "node_io_1",
          "x": 30,
          "y": 286,
          "w": 150,
          "h": 46,
          "title": "Jira & PRF telemetry",
          "body": "Authoritative engineering backlog.",
          "accent_color": "#212322"
        },
        {
          "token": "CONNECTOR",
          "id": "conn_node_1",
          "x1": 105,
          "y1": 286,
          "x2": 105,
          "y2": 272,
          "color": "#6B7077",
          "arrow": "UP"
        }
      ],
      "speaker_notes": "Slide 2 illustrates the two-phase separation between engineering ingestion and external commercial sign-off."
    },
    {
      "slide_index": 3,
      "layout_id": "LAYOUT_CONTENT_FRAME",
      "mode": "MODE_B",
      "slots": {
        "{{EYEBROW}}": "COMMERCIAL STRATEGIC ROADMAP",
        "{{TITLE}}": "Rates & Clearing — Commercial Horizon Roadmap",
        "{{SUBTITLE}}": "Customer-Facing Value Propositions & Planned Timeline Horizons"
      },
      "canvas_shapes": [
        { "token": "HORIZON_HEADER", "x": 30, "y": 88, "w": 135, "h": 18, "title": "PILLAR" },
        { "token": "HORIZON_HEADER", "x": 173, "y": 88, "w": 167, "h": 18, "title": "NOW" },
        { "token": "HORIZON_HEADER", "x": 348, "y": 88, "w": 167, "h": 18, "title": "NEXT" },
        { "token": "HORIZON_HEADER", "x": 523, "y": 88, "w": 167, "h": 18, "title": "LATER" },
        {
          "token": "PILLAR_HEADER",
          "x": 30,
          "y": 114,
          "w": 135,
          "h": 58,
          "icon": "◈",
          "title": "Coverage and connectivity",
          "accent_color": "#CA0F61"
        },
        {
          "token": "DELIVERABLE_STRIP",
          "x": 177,
          "y": 118,
          "w": 159,
          "h": 22,
          "title": "PLN POLSTR Swaptions & XCCY",
          "badge": { "type": "LIVE", "label": "LIVE" }
        },
        {
          "token": "DELIVERABLE_STRIP",
          "x": 352,
          "y": 118,
          "w": 159,
          "h": 22,
          "title": "BRL RFR Swaptions",
          "badge": { "type": "UAT", "label": "UAT" }
        },
        {
          "token": "DELIVERABLE_STRIP",
          "x": 527,
          "y": 118,
          "w": 159,
          "h": 22,
          "title": "CNY-LPR IRS & ZAR-Prime Basis",
          "badge": null
        }
      ],
      "speaker_notes": "Slide 3 presents the dense commercial roadmap matrix structured by the four canonical OSTTRA pillars and three executive horizon columns (NOW, NEXT, LATER)."
    }
  ]
}
```

### Standalone SlidesApp execution snippet

The following container-bound or standalone Apps Script function demonstrates how `SlidesApp` renders `MODE_A` and `MODE_B` slides into a cloned master template:

```js
function compileDeckFromJson(payloadJsonString, templateId, destinationFolderId) {
  var payload = JSON.parse(payloadJsonString);
  var templateFile = DriveApp.getFileById(templateId);
  var destFolder = DriveApp.getFolderById(destinationFolderId);

  // 1. Mandatory: Clone the locked template
  var copiedFile = templateFile.makeCopy(payload.deck_title + " (" + new Date().toLocaleDateString() + ")", destFolder);
  var presentation = SlidesApp.openById(copiedFile.getId());
  var masterSlides = presentation.getSlides();

  // Reference layouts: Slide 0 = Cover, Slide 1 = Content Frame
  var coverMaster = masterSlides[0];
  var contentMaster = masterSlides[1];

  for (var i = 0; i < payload.slides.length; i++) {
    var slideData = payload.slides[i];
    var targetSlide;

    if (slideData.mode === "MODE_A") {
      targetSlide = (i === 0) ? coverMaster : presentation.appendSlide(coverMaster.getLayout());
      for (var token in slideData.slots) {
        targetSlide.replaceAllText(token, slideData.slots[token]);
      }
    } else if (slideData.mode === "MODE_B") {
      targetSlide = presentation.appendSlide(contentMaster.getLayout());
      
      // Replace header slots
      for (var slot in slideData.slots) {
        targetSlide.replaceAllText(slot, slideData.slots[slot]);
      }

      // Draw canvas shapes
      if (slideData.canvas_shapes) {
        for (var j = 0; j < slideData.canvas_shapes.length; j++) {
          var shape = slideData.canvas_shapes[j];
          if (shape.token === "CARD_ACCENT_TOP") {
            var bgBox = targetSlide.insertShape(SlidesApp.ShapeType.RECTANGLE, shape.x, shape.y, shape.w, shape.h);
            bgBox.getFill().setSolidFill("#F7F7F9");
            bgBox.getBorder().getLineFill().setSolidFill(shape.accent_color || "#D60050");
            bgBox.getBorder().setWeight(1);
            var tf = bgBox.getText();
            tf.setText(shape.title + "\n" + shape.body);
            tf.getTextStyle().setFontFamily("Public Sans").setForegroundColor("#212222");
          } else if (shape.token === "CONNECTOR" && shape.arrow === "RIGHT") {
            var arrow = targetSlide.insertShape(SlidesApp.ShapeType.RIGHT_ARROW, shape.x1, shape.y1 - 3, shape.x2 - shape.x1, 6);
            arrow.getFill().setSolidFill(shape.color || "#6B7077");
            arrow.getBorder().setTransparent();
          }
        }
      }
    }

    if (slideData.speaker_notes) {
      targetSlide.getNotesPage().getSpeakerNotesShape().getText().setText(slideData.speaker_notes);
    }
  }

  // Remove seed master slides if appended
  presentation.saveAndClose();
  return copiedFile.getUrl();
}
```

---

## Operating workflows

### Workflow A: Automated batch generation (Google Sheets)

- Input or refresh structured narrative copy within the `Slide_Generator` tab.  
- Click **OSTTRA Slides \> Generate Brand-Compliant Deck**.  
- The script clones the locked master, substitutes all tokens, refreshes linked charts, and returns the direct link to the newly compiled deck.

### Workflow B: Agentic Markdown-to-JSON generation (Antigravity)

- Author and verify product capabilities and commercial roadmaps in `products/` and `out/`.  
- Prompt Antigravity to compile the narrative into a Slide JSON payload obeying `standard/visual-standards.md` and letterbox canvas limits.  
- Verify coordinate bounds against the letterbox canvas rules and execute the compileDeckFromJson() Apps Script function above into a cloned master template.

### Workflow C: Ad-hoc single slide edits

- When adding slides manually, select an existing locked layout from the layout picker.  
- Use **Ctrl+Shift+V** (Windows) or **Cmd+Shift+V** (macOS) to paste plain text, preserving locked font families, weights, and colour styles.  
- Never use generic ungrounded slide generation tools that draw unformatted freeform shapes over the locked template canvas.

### Workflow D: Direct roadmap presentation export (`exportRoadmapToGoogleSlides`)

- Staged commercial deliverables in the Commercial Roadmaps portal are exported directly via **Export to Google Slides** (`Backend.gs`).
- **Automated 4-Pillar Normalization:** Items are automatically mapped into the four canonical OSTTRA pillars:
  1. `Coverage and connectivity` (market expansion, currency coverage, benchmarks, swaps, RFRs, IRS, gateways)
  2. `Functional and workflows` (trade lifecycle automation, partial terminations, broker novations, Bermudan exercise, CSAs)
  3. `Data and AI` (ISDA definitions, market switches, digital assistant, AI copilot, reporting analytics)
  4. `Platform and scale` (cloud resilience, failover infrastructure, drop copy, VCON, high throughput, low latency)
- **Executive Horizon Partitioning:** Automatically bucketed into `NOW`, `NEXT`, and `LATER`.
- **Status Badges:** Items auto-render green `LIVE` badges if delivered/live, and lavender `UAT` badges if active in client UAT.
- **Dynamic Slide Clustering:** If $\le 16$ deliverables, renders a unified, high-density matrix on a single 16:9 canvas. If $> 16$ deliverables, partitions into balanced 2-slide clusters to preserve generous whitespace and readability.
- **Automated Sharing:** Automatically shares the resulting Google Slides presentation directly with the active user's Google account with `EDIT` permissions.

---

## Reference: OSTTRA typography & colour specifications

| Element | Font Family | Weight | Size | Token & Hex | Rules |
| :---- | :---- | :---- | :---- | :---- | :---- |
| **Eyebrow / Tag** | Public Sans | Medium | 7 pt | N70 (`#6B7077`) | Strictly ALL CAPS; no leading slash per house style |
| **Slide Title** | Public Sans | Bold | 23 pt | N100 (`#0C0C0C`) | Strictly single line; sentence case |
| **Subtitle** | Public Sans | Semi Bold | 12 pt | N80 (`#4A5057`) | Optional explanatory anchor |
| **Body Copy** | Public Sans | Normal | 8–18 pt | N90 (`#212222`) | Bound within standard 12-column grid margins |
| **Card Fill** | — | — | — | N10 (`#F7F7F9`) | Neutral background surface for stat callouts and matrix cards |
| **Hero Accent** | — | — | — | Rubine 600 (`#D60050`) | Follow 60-30-10 distribution; max \~10% visual weight per slide |

&nbsp;