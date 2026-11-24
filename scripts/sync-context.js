/**
 * Context & Guardrails Synchronizer (Dynamic Multi-Product Architecture)
 * Ingests shared guardrails and all product-specific markdown folders under context/
 * (including nested division structures like context/fx_and_s/ and context/r_and_c/)
 * and generates Apps Script compatible PromptContext.gs.
 */

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const contextDir = path.join(rootDir, 'context');
const guardrailsDir = path.join(contextDir, 'guardrails');
const outputPath = path.join(rootDir, 'PromptContext.gs');

function readDirMarkdown(dirPath) {
  if (!fs.existsSync(dirPath)) return '';
  const files = fs.readdirSync(dirPath).filter(f => f.endsWith('.md')).sort();
  return files.map(file => {
    const filePath = path.join(dirPath, file);
    const content = fs.readFileSync(filePath, 'utf8');
    return `\n/* ==================== FILE: ${file} ==================== */\n${content}`;
  }).join('\n\n');
}

function readAllMarkdownRecursive(dirPath) {
  if (!fs.existsSync(dirPath)) return '';
  let mdContent = '';
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory() && !entry.name.startsWith('.')) {
      const subContent = readAllMarkdownRecursive(fullPath);
      if (subContent.trim()) {
        mdContent += (mdContent ? '\n\n' : '') + subContent;
      }
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      const content = fs.readFileSync(fullPath, 'utf8');
      mdContent += `\n/* ==================== FILE: ${entry.name} ==================== */\n${content}\n`;
    }
  }
  return mdContent;
}

function escapeForJsTemplate(str) {
  return JSON.stringify(str);
}

function syncContext() {
  const guardrailsContent = readDirMarkdown(guardrailsDir);

  const productContexts = {};

  // 1. Scan leaf directories for specific product keys (e.g. CFM, ETD, RATES)
  function scanLeafDirs(currentDir) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    const mdFiles = entries.filter(e => e.isFile() && e.name.endsWith('.md')).sort();
    if (mdFiles.length > 0) {
      const content = mdFiles.map(file => {
        const filePath = path.join(currentDir, file.name);
        return `\n/* ==================== FILE: ${file.name} ==================== */\n${fs.readFileSync(filePath, 'utf8')}`;
      }).join('\n\n');
      const key = path.basename(currentDir).toUpperCase().replace(/[^A-Z0-9_]/g, '_');
      productContexts[key] = (productContexts[key] ? productContexts[key] + '\n\n' : '') + content;
    }

    const subDirs = entries.filter(e => e.isDirectory() && !e.name.startsWith('.') && e.name !== 'guardrails');
    for (const sub of subDirs) {
      scanLeafDirs(path.join(currentDir, sub.name));
    }
  }

  scanLeafDirs(contextDir);

  // 2. Also register top-level division aggregates (e.g. FX_AND_S, R_AND_C)
  const divisionDirs = fs.readdirSync(contextDir, { withFileTypes: true })
    .filter(e => e.isDirectory() && e.name !== 'guardrails' && !e.name.startsWith('.'));

  for (const div of divisionDirs) {
    const divKey = div.name.toUpperCase().replace(/[^A-Z0-9_]/g, '_');
    const fullDivPath = path.join(contextDir, div.name);
    const divContent = readAllMarkdownRecursive(fullDivPath);
    if (divContent.trim()) {
      productContexts[divKey] = divContent;
    }
  }

  const availableProductsList = Object.keys(productContexts).sort();

  let fileContent = `/**
 * Auto-generated from context/ by scripts/sync-context.js
 * DO NOT EDIT DIRECTLY. Update markdown files in context/ and run:
 *   node scripts/sync-context.js
 */

/**
 * Returns canonical OSTTRA editorial, brand, house style, and claims guardrails.
 */
function getGuardrailsMarkdown_() {
  return ${escapeForJsTemplate(guardrailsContent)};
}

/**
 * List of registered product codes with domain context.
 */
function getAvailableProductContexts_() {
  return ${JSON.stringify(availableProductsList)};
}

/**
 * Returns product-specific context for a requested product code or name.
 * Resolves standard aliases (e.g. CFM, ETD, Cashflows, Rates, MarkitWire, R&C).
 */
function getProductContextMarkdown_(productName) {
  var raw = String(productName || 'CFM').toUpperCase().trim();
  var key = raw;

  // Alias normalization
  if (key.indexOf('CASH') !== -1 || key.indexOf('CFM') !== -1) {
    key = 'CFM';
  } else if (key.indexOf('ETD') !== -1 || key.indexOf('FUTUR') !== -1 || key.indexOf('OPTION') !== -1 || key.indexOf('EXCHANGE') !== -1) {
    key = 'ETD';
  } else if (key.indexOf('FX') !== -1 || key.indexOf('SECURIT') !== -1) {
    key = 'FX_AND_S';
  } else if (key.indexOf('RATE') !== -1 || key.indexOf('MARKITWIRE') !== -1 || key.indexOf('MW') !== -1 || key.indexOf('IRS') !== -1) {
    key = 'RATES';
  } else if (key.indexOf('R_AND_C') !== -1 || key.indexOf('R AND C') !== -1 || key.indexOf('R&C') !== -1 || key.indexOf('CREDIT') !== -1) {
    key = 'R_AND_C';
  }

  var contexts = {
`;

  availableProductsList.forEach((prodKey, index) => {
    const isLast = index === availableProductsList.length - 1;
    fileContent += `    ${JSON.stringify(prodKey)}: ${escapeForJsTemplate(productContexts[prodKey])}${isLast ? '' : ','}\n`;
  });

  fileContent += `  };

  return contexts[key] || contexts['RATES'] || contexts['CFM'] || '';
}

/**
 * Backwards-compatible alias for Cash Flow Management (CFM) context.
 */
function getCfmContextMarkdown_() {
  return getProductContextMarkdown_('CFM');
}

/**
 * Backwards-compatible alias for Exchange Traded Derivatives (ETD) context.
 */
function getEtdContextMarkdown_() {
  return getProductContextMarkdown_('ETD');
}

/**
 * Backwards-compatible alias for Rates (MarkitWire) context.
 */
function getRatesContextMarkdown_() {
  return getProductContextMarkdown_('RATES');
}

/**
 * Backwards-compatible alias for translation rules.
 */
function getTranslationRulesMarkdown_() {
  return getGuardrailsMarkdown_();
}
`;

  fs.writeFileSync(outputPath, fileContent, 'utf8');
  console.log(`Successfully generated PromptContext.gs with ${availableProductsList.length} product(s): ${availableProductsList.join(', ')}`);
}

syncContext();
