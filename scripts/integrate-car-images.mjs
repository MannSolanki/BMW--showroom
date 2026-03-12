import fs from 'node:fs';
import path from 'node:path';

const projectRoot = process.cwd();
const sourceRoot = path.join(projectRoot, 'images');
const assetsRoot = path.join(projectRoot, 'src', 'assets', 'cars');
const generatedFile = path.join(assetsRoot, 'generated.ts');
const reportFile = path.join(assetsRoot, 'integration-report.md');

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);
const VIEW_PRIORITY = ['', 'front_view', 'front_end', 'front', 'side_view', 'side', 'back_view', 'back', 'dashboard'];
const DESCRIPTOR_ALIASES = new Map([
  ['front', 'front_view'],
  ['front_end', 'front_view'],
  ['back', 'back_view'],
  ['side', 'side_view'],
  ['couple', 'coupe'],
]);

const MODEL_RULES = [
  {
    id: 'm3-competition',
    canonicalBase: 'bmw_m3_competition_xdrive',
    folderAliases: ['m3'],
    legacyBases: ['bmw_m3', 'bmw_m_3'],
  },
  {
    id: 'm2',
    canonicalBase: 'bmw_m2_coupe',
    folderAliases: ['m2'],
    legacyBases: ['bmw_m2', 'bmw_m_2'],
  },
  {
    id: '3-series',
    canonicalBase: 'bmw_3_series_sedan',
    folderAliases: ['3_series'],
    legacyBases: ['bmw_3_series', 'bmw_3_series_sedan'],
  },
  {
    id: '5-series',
    canonicalBase: 'bmw_5_series_sedan',
    folderAliases: ['5_series'],
    legacyBases: ['bmw_5_series', 'bmw_5_series_sedan'],
  },
  {
    id: '7-series',
    canonicalBase: 'bmw_7_series_sedan',
    folderAliases: ['7_series'],
    legacyBases: ['bmw_7_series', 'bmw_7_series_sedan'],
  },
  {
    id: 'z4-m40i',
    canonicalBase: 'bmw_z4_m40i',
    folderAliases: ['z4_m40i'],
    legacyBases: ['bmw_z4_m40i', 'bmw_z_4_m_40_i'],
  },
  {
    id: null,
    canonicalBase: 'bmw_m4_coupe',
    folderAliases: ['m4_couple', 'm4_coupe'],
    legacyBases: ['bmw_m4_coupe', 'bmw_m_4_couple'],
  },
  {
    id: null,
    canonicalBase: 'bmw_z4',
    folderAliases: ['z4'],
    legacyBases: ['bmw_z4', 'bmw_z_4'],
  },
];

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function normalizeSegment(value) {
  return value
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/backview/gi, 'back view')
    .replace(/frontview/gi, 'front view')
    .replace(/sideview/gi, 'side view')
    .replace(/frontend/gi, 'front end')
    .replace(/dashboard/gi, 'dashboard')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .replace(/_+/g, '_');
}

function collectImages(dirPath) {
  if (!fs.existsSync(dirPath)) return [];

  const files = [];

  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectImages(fullPath));
      continue;
    }

    if (IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      files.push(fullPath);
    }
  }

  return files;
}

function chooseUniqueTarget(baseName, ext, skipPath = null) {
  let index = 1;
  let candidate = `${baseName}${ext}`;

  while (true) {
    const candidatePath = path.join(assetsRoot, candidate);
    if (!fs.existsSync(candidatePath) || path.resolve(candidatePath) === path.resolve(skipPath ?? '')) {
      return candidate;
    }

    index += 1;
    candidate = `${baseName}_${index}${ext}`;
  }
}

function normalizeDescriptor(value) {
  const normalized = normalizeSegment(value);
  return DESCRIPTOR_ALIASES.get(normalized) ?? normalized;
}

function getRuleFromFolder(folderSlug) {
  return MODEL_RULES.find((rule) => rule.folderAliases.includes(folderSlug)) ?? null;
}

function getRuleFromAssetBase(assetBase) {
  return MODEL_RULES.find((rule) => {
    return [rule.canonicalBase, ...rule.legacyBases].some((base) => assetBase === base || assetBase.startsWith(`${base}_`));
  }) ?? null;
}

function splitAssetBase(assetBase) {
  const rule = getRuleFromAssetBase(assetBase);
  if (!rule) return null;

  const baseMatch = [rule.canonicalBase, ...rule.legacyBases]
    .sort((left, right) => right.length - left.length)
    .find((base) => assetBase === base || assetBase.startsWith(`${base}_`));

  if (!baseMatch) return null;

  const suffix = assetBase === baseMatch ? '' : assetBase.slice(baseMatch.length + 1);
  return {
    rule,
    suffix: normalizeDescriptor(suffix),
  };
}

function getDescriptorForSource(filePath, rule) {
  const sourceBase = normalizeSegment(path.basename(filePath, path.extname(filePath)));
  const folderSlug = normalizeSegment(path.basename(path.dirname(filePath)));
  const canonicalTokens = new Set(rule.canonicalBase.replace(/^bmw_/, '').split('_').filter(Boolean));
  const folderTokens = new Set(folderSlug.split('_').filter(Boolean));
  const tokens = sourceBase.split('_').filter(Boolean);

  const remaining = tokens.filter((token) => !canonicalTokens.has(token) && !folderTokens.has(token) && token !== 'bmw');
  const descriptor = normalizeDescriptor(remaining.join('_'));

  return descriptor === 'series' ? '' : descriptor;
}

function moveSourceImages(logs) {
  const sourceFiles = collectImages(sourceRoot);

  for (const filePath of sourceFiles) {
    const folderSlug = normalizeSegment(path.basename(path.dirname(filePath)));
    const rule = getRuleFromFolder(folderSlug) ?? {
      id: null,
      canonicalBase: `bmw_${folderSlug || normalizeSegment(path.basename(filePath, path.extname(filePath)))}`,
    };
    const descriptor = getDescriptorForSource(filePath, rule);
    const ext = path.extname(filePath).toLowerCase();
    const baseName = descriptor ? `${rule.canonicalBase}_${descriptor}` : rule.canonicalBase;
    const targetName = chooseUniqueTarget(baseName, ext);
    const targetPath = path.join(assetsRoot, targetName);

    fs.renameSync(filePath, targetPath);
    logs.push({
      from: path.relative(projectRoot, filePath).replace(/\\/g, '/'),
      to: path.relative(projectRoot, targetPath).replace(/\\/g, '/'),
    });
  }
}

function normalizeExistingAssets(logs) {
  const assetFiles = collectImages(assetsRoot);

  for (const filePath of assetFiles) {
    const ext = path.extname(filePath).toLowerCase();
    const assetBase = path.basename(filePath, ext);
    const resolved = splitAssetBase(assetBase);

    if (!resolved) continue;

    const desiredBase = resolved.suffix
      ? `${resolved.rule.canonicalBase}_${resolved.suffix}`
      : resolved.rule.canonicalBase;
    const desiredName = chooseUniqueTarget(desiredBase, ext, filePath);
    const desiredPath = path.join(assetsRoot, desiredName);

    if (path.resolve(filePath) === path.resolve(desiredPath)) continue;

    fs.renameSync(filePath, desiredPath);
    logs.push({
      from: path.relative(projectRoot, filePath).replace(/\\/g, '/'),
      to: path.relative(projectRoot, desiredPath).replace(/\\/g, '/'),
    });
  }
}

function getPrimaryImages() {
  const assetFiles = collectImages(assetsRoot).map((filePath) => path.basename(filePath));
  const filesByModel = new Map();

  for (const rule of MODEL_RULES.filter((entry) => entry.id)) {
    const matches = assetFiles
      .filter((fileName) => {
        const ext = path.extname(fileName);
        const base = path.basename(fileName, ext);
        return base === rule.canonicalBase || base.startsWith(`${rule.canonicalBase}_`);
      })
      .sort((left, right) => {
        const leftBase = path.basename(left, path.extname(left));
        const rightBase = path.basename(right, path.extname(right));
        const leftSuffix = leftBase === rule.canonicalBase ? '' : leftBase.slice(rule.canonicalBase.length + 1);
        const rightSuffix = rightBase === rule.canonicalBase ? '' : rightBase.slice(rule.canonicalBase.length + 1);
        const leftPriority = VIEW_PRIORITY.indexOf(leftSuffix);
        const rightPriority = VIEW_PRIORITY.indexOf(rightSuffix);
        const normalizedLeft = leftPriority === -1 ? VIEW_PRIORITY.length : leftPriority;
        const normalizedRight = rightPriority === -1 ? VIEW_PRIORITY.length : rightPriority;
        return normalizedLeft - normalizedRight;
      });

    if (matches.length > 0) {
      filesByModel.set(rule.id, matches[0]);
    }
  }

  return filesByModel;
}

function buildGeneratedFile(filesByModel) {
  const lines = [
    '// This file is generated by scripts/integrate-car-images.mjs',
    '',
    'export const carImageByModelId = {',
  ];

  for (const rule of MODEL_RULES.filter((entry) => entry.id)) {
    const imageFile = filesByModel.get(rule.id);
    if (imageFile) {
      lines.push(`  '${rule.id}': new URL('./${imageFile}', import.meta.url).href,`);
    }
  }

  lines.push('} as const;');
  lines.push('');

  return `${lines.join('\n')}\n`;
}

function readExistingRenameLogs() {
  if (!fs.existsSync(reportFile)) return [];

  const content = fs.readFileSync(reportFile, 'utf8');
  const match = content.match(/## Renamed and moved files\n\n([\s\S]*?)\n## Primary gallery images/);
  if (!match) return [];

  return match[1]
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.startsWith('- '));
}

function buildReport(logs, filesByModel) {
  const persistedLogs = logs.length > 0 ? logs.map((log) => `- ${log.from} -> ${log.to}`) : readExistingRenameLogs();
  const lines = [
    '# Car image integration report',
    '',
    '## Renamed and moved files',
    '',
  ];

  if (persistedLogs.length === 0) {
    lines.push('No source image changes were needed.');
  } else {
    for (const log of persistedLogs) {
      lines.push(log);
    }
  }

  lines.push('');
  lines.push('## Primary gallery images');
  lines.push('');

  for (const rule of MODEL_RULES.filter((entry) => entry.id)) {
    lines.push(`- ${rule.id}: ${filesByModel.get(rule.id) ?? 'not available'}`);
  }

  lines.push('');
  return `${lines.join('\n')}\n`;
}

ensureDir(assetsRoot);

const logs = [];
moveSourceImages(logs);
normalizeExistingAssets(logs);

const filesByModel = getPrimaryImages();

fs.writeFileSync(generatedFile, buildGeneratedFile(filesByModel), 'utf8');
fs.writeFileSync(reportFile, buildReport(logs, filesByModel), 'utf8');

console.log(`Generated ${path.relative(projectRoot, generatedFile)}.`);
console.log(`Wrote ${path.relative(projectRoot, reportFile)}.`);
