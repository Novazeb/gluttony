#!/usr/bin/env node
const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execSync, spawnSync } = require('child_process');

const rootDir = path.resolve(__dirname, '..');

console.log('Running Gluttony Comprehensive Test Suite...');

// --- Test 1: Frontmatter Parsing & Canonical Skill Validation ---
const skillPath = path.join(rootDir, 'skills', 'gluttony', 'SKILL.md');
assert.ok(fs.existsSync(skillPath), 'Canonical skills/gluttony/SKILL.md must exist');

const skillContent = fs.readFileSync(skillPath, 'utf8');
const fmMatch = skillContent.match(/^---\r?\n([\s\S]*?)\r?\n---/);
assert.ok(fmMatch, 'SKILL.md must have valid YAML frontmatter delimiters (---)');

const fmText = fmMatch[1];
const fm = {};
for (const line of fmText.split(/\r?\n/)) {
  const kv = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
  if (kv) {
    let val = kv[2].trim().replace(/^["']|["']$/g, '');
    fm[kv[1]] = val;
  }
}

assert.strictEqual(fm.name, 'gluttony', 'Frontmatter name must be "gluttony"');
assert.ok(fm.description && fm.description.length > 20, 'Frontmatter description must be descriptive');
assert.ok(skillContent.includes('argument-hint:'), 'Frontmatter must specify argument-hint');

// Validate Rule Sections & Essential Rules in core gluttony
const requiredRules = [
  'Rule 1: Answer-First & Zero Ceremony',
  'Rule 2: Numbered Actionable Steps',
  'Rule 3: Progressive Disclosure (Cognitive Cap)',
  'Rule 4: Useful Time Estimates',
  'Rule 5: Actionable Ending',
  'Rule 6: The Simplicity Ladder',
  'Rule 7: Reject Speculative Abstractions',
  'Rule 8: Investigate Before Editing',
  'Rule 9: Risk-Based Clarification (Stop Guessing)',
  'Rule 10: Risk-Proportionate Verification',
  'Rule 11: Preserve Existing Contracts',
  'Rule 12: Dependency Discipline',
  'Rule 13: Remove Noise Comments',
  'Rule 14: Preserve High-Value Comments',
  'Rule 15: Destructive Action Safeguard',
  'Rule 16: Non-Negotiable Security Boundaries'
];

for (const rule of requiredRules) {
  assert.ok(skillContent.includes(rule), `SKILL.md must contain exact definition: ${rule}`);
}
assert.ok(skillContent.includes('Modes of Operation'), 'SKILL.md must define Modes of Operation');
assert.ok(skillContent.includes('Mode Selection'), 'SKILL.md must define Mode Selection');
assert.ok(skillContent.includes('Auto-Escalation'), 'SKILL.md must define Auto-Escalation');
assert.ok(skillContent.includes('## Precedence'), 'SKILL.md must define Precedence section');
assert.ok(skillContent.includes('Scope Boundary'), 'SKILL.md must define Scope Boundary');
assert.ok(skillContent.includes('`lite`'), 'SKILL.md must define lite mode');
assert.ok(skillContent.includes('`full`'), 'SKILL.md must define full mode');
assert.ok(skillContent.includes('`strict`'), 'SKILL.md must define strict mode');

// Validate specialized gluttony-ui skill
const uiSkillPath = path.join(rootDir, 'skills', 'gluttony-ui', 'SKILL.md');
assert.ok(fs.existsSync(uiSkillPath), 'Canonical skills/gluttony-ui/SKILL.md must exist');
const uiSkillContent = fs.readFileSync(uiSkillPath, 'utf8');
assert.ok(uiSkillContent.includes('name: gluttony-ui'), 'UI skill frontmatter name must be gluttony-ui');

const requiredUiRules = [
  'Rule 1: The Purpose Test',
  'Rule 2: Restraint in Color, Depth, and Geometry',
  'Rule 3: Authentic Content Structure',
  'Rule 4: Accessibility & Platform Baseline',
  'Rule 5: Contrast Ratio Verification Tooling'
];

for (const rule of requiredUiRules) {
  assert.ok(uiSkillContent.includes(rule), `gluttony-ui SKILL.md must contain definition: ${rule}`);
}

const coreCmdPath = path.join(rootDir, 'commands', 'gluttony.toml');
assert.ok(fs.existsSync(coreCmdPath), 'commands/gluttony.toml must exist');
const coreCmdContent = fs.readFileSync(coreCmdPath, 'utf8');
assert.ok(!coreCmdContent.includes('1-2-3 actionable steps'), 'commands/gluttony.toml must not constrain steps to 1-2-3');
assert.ok(!coreCmdContent.includes('monotonous AI template designs'), 'commands/gluttony.toml must not contain legacy UI constraints');

const uiCmdPath = path.join(rootDir, 'commands', 'gluttony-ui.toml');
assert.ok(fs.existsSync(uiCmdPath), 'commands/gluttony-ui.toml must exist');

// Validate specialized gluttony-audit skill
const auditSkillPath = path.join(rootDir, 'skills', 'gluttony-audit', 'SKILL.md');
assert.ok(fs.existsSync(auditSkillPath), 'Canonical skills/gluttony-audit/SKILL.md must exist');
const auditSkillContent = fs.readFileSync(auditSkillPath, 'utf8');
assert.ok(auditSkillContent.includes('name: gluttony-audit'), 'Audit skill frontmatter name must be gluttony-audit');
assert.ok(auditSkillContent.includes('Strictly Read-Only'), 'Audit skill must enforce Strictly Read-Only boundary');
assert.ok(auditSkillContent.includes('Axis 1: YAGNI, Speculation & Architectural Indirection'), 'Audit skill must define Axis 1');
assert.ok(auditSkillContent.includes('Axis 2: Dependency Bloat vs Native/Stdlib'), 'Audit skill must define Axis 2');
assert.ok(auditSkillContent.includes('Axis 3: Comment Hygiene & Boilerplate Slop'), 'Audit skill must define Axis 3');

const auditCmdPath = path.join(rootDir, 'commands', 'gluttony-audit.toml');
assert.ok(fs.existsSync(auditCmdPath), 'commands/gluttony-audit.toml must exist');

// Validate specialized gluttony-refactor skill
const refactorSkillPath = path.join(rootDir, 'skills', 'gluttony-refactor', 'SKILL.md');
assert.ok(fs.existsSync(refactorSkillPath), 'Canonical skills/gluttony-refactor/SKILL.md must exist');
const refactorSkillContent = fs.readFileSync(refactorSkillPath, 'utf8');
assert.ok(refactorSkillContent.includes('name: gluttony-refactor'), 'Refactor skill frontmatter name must be gluttony-refactor');
assert.ok(refactorSkillContent.includes('Behavior-Preserving Only'), 'Refactor skill must enforce Behavior-Preserving Only boundary');
assert.ok(refactorSkillContent.includes('Phase 1: Investigate'), 'Refactor skill must define Phase 1');
assert.ok(refactorSkillContent.includes('Phase 2: Baseline'), 'Refactor skill must define Phase 2');
assert.ok(refactorSkillContent.includes('Phase 3: Transform'), 'Refactor skill must define Phase 3');
assert.ok(refactorSkillContent.includes('Phase 4: Verify'), 'Refactor skill must define Phase 4');

const refactorCmdPath = path.join(rootDir, 'commands', 'gluttony-refactor.toml');
assert.ok(fs.existsSync(refactorCmdPath), 'commands/gluttony-refactor.toml must exist');

console.log(`[PASS] Test 1: Canonical gluttony (${requiredRules.length} core rules), gluttony-ui (${requiredUiRules.length} UI rules), gluttony-audit (3 audit axes), and gluttony-refactor (4-phase protocol) validated`);

// --- Test 2: Platform Manifest Validation & Path Integrity ---
const manifests = [
  { file: '.claude-plugin/plugin.json', checkSkills: true },
  { file: '.codex-plugin/plugin.json', checkSkills: true },
  { file: '.antigravity-plugin/plugin.json', checkSkills: true, checkCommands: true },
  { file: '.openclaw/plugin.json', checkEntry: true },
  { file: '.opencode/plugin.json', checkSkills: true },
  { file: '.kiro-plugin/plugin.json', checkSkills: true },
  { file: '.devin-plugin/plugin.json', checkSkills: true },
  { file: '.grok-plugin/plugin.json', checkSkills: true },
  { file: '.kimi-plugin/plugin.json', checkSkills: true },
  { file: '.qoder-plugin/plugin.json', checkRules: true },
  { file: 'gemini-extension.json', checkSkills: true, checkCommands: true },
  { file: 'opencode.json', checkSkills: true },
  { file: 'plugin.json', checkSkills: true, checkCommands: true },
  { file: 'package.json' }
];

const pkgVersion = require(path.join(rootDir, 'package.json')).version;
for (const m of manifests) {
  const fullPath = path.join(rootDir, m.file);
  assert.ok(fs.existsSync(fullPath), `Manifest must exist: ${m.file}`);
  const data = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  assert.strictEqual(data.name, 'gluttony', `${m.file} name must be "gluttony"`);
  assert.strictEqual(data.version, pkgVersion, `${m.file} version must match package.json`);
  assert.ok(data.description, `${m.file} must have description`);

  // Verify referenced paths exist
  if (m.checkSkills && data.skills) {
    const skillDir = path.resolve(rootDir, data.skills);
    assert.ok(fs.existsSync(skillDir), `${m.file}: referenced skills dir must exist at ${skillDir}`);
  }
  if (m.checkCommands && data.commands) {
    const cmdDir = path.resolve(rootDir, data.commands);
    assert.ok(fs.existsSync(cmdDir), `${m.file}: referenced commands dir must exist at ${cmdDir}`);
  }
  if (m.checkRules && data.rules) {
    const rulesFile = path.resolve(rootDir, data.rules);
    assert.ok(fs.existsSync(rulesFile), `${m.file}: referenced rules file must exist at ${rulesFile}`);
  }
  if (m.checkEntry && data.entry) {
    const entryFile = path.resolve(rootDir, data.entry);
    assert.ok(fs.existsSync(entryFile), `${m.file}: referenced entry file must exist at ${entryFile}`);
  }
}
assert.ok(fs.readFileSync(path.join(rootDir, 'plugin.yaml'), 'utf8').includes(`version: ${pkgVersion}`), 'plugin.yaml version must match package.json');
assert.ok(fs.readFileSync(path.join(rootDir, '__init__.py'), 'utf8').includes(`__version__ = "${pkgVersion}"`), '__init__.py version must match package.json');
console.log(`[PASS] Test 2: All ${manifests.length} platform manifests validated with active path integrity`);

// --- Test 3: Contrast Checker Multi-Format & Target Flags ---
const contrastTests = [
  { fg: '#FFFFFF', bg: '#000000', flag: '--target=normal', expectedPass: true },
  { fg: 'rgb(255, 255, 255)', bg: 'rgb(0, 0, 0)', flag: '--target=normal', expectedPass: true },
  { fg: 'hsl(0, 0%, 100%)', bg: 'hsl(0, 0%, 0%)', flag: '--target=normal', expectedPass: true },
  { fg: '#94a3b8', bg: '#0f172a', flag: '--target=large', expectedPass: true },
  // True ratio 4.4994:1 must not round up to 4.5
  { fg: '#158a00', bg: '#ffffff', flag: '--target=normal', expectedPass: false },
  // 50% white over black is ~5.3:1, not 21:1
  { fg: 'rgba(255, 255, 255, 0.5)', bg: '#000000', flag: '--target=normal', expectedPass: true },
  { fg: 'rgba(255, 255, 255, 0.5)', bg: '#000000', flag: '--target=aaa', expectedPass: false },
  { fg: '#ffffff80', bg: '#000000', flag: '--target=aaa', expectedPass: false },
  { fg: '#zzz', bg: '#000000', flag: '--target=normal', expectedPass: false },
  { fg: 'rgb(300, 0, 0)', bg: '#000000', flag: '--target=large', expectedPass: false }
];

for (const ct of contrastTests) {
  const res = spawnSync(process.execPath, ['script/contrast.js', ct.fg, ct.bg, ct.flag], { cwd: rootDir });
  assert.strictEqual(res.status === 0, ct.expectedPass, `Contrast check for ${ct.fg} on ${ct.bg} ${ct.flag} should ${ct.expectedPass ? 'pass' : 'fail'}`);
}
console.log('[PASS] Test 3: Contrast utility verified across HEX, RGB, HSL, and custom thresholds');

// --- Test 4: False Positive Statusline Hook Validation ---
const bashHook = fs.readFileSync(path.join(rootDir, 'hooks', 'statusline.sh'), 'utf8');
const psHook = fs.readFileSync(path.join(rootDir, 'hooks', 'statusline.ps1'), 'utf8');

assert.ok(bashHook.includes('grep -qi "gluttony"'), 'statusline.sh must verify "gluttony" signature');
assert.ok(psHook.includes('Pattern "gluttony"'), 'statusline.ps1 must verify "gluttony" signature');
console.log('[PASS] Test 4: Statusline hooks verified to prevent generic false-positives');

// --- Test 5: Build Generator Execution ---
// Fake home so the test never writes into the user's real ~/.gemini config
const fakeHome = fs.mkdtempSync(path.join(os.tmpdir(), 'gluttony-home-'));
try {
  execSync('node script/build.js', { cwd: rootDir, stdio: 'pipe', env: { ...process.env, HOME: fakeHome, USERPROFILE: fakeHome } });
} finally {
  fs.rmSync(fakeHome, { recursive: true, force: true });
}
console.log('[PASS] Test 5: SSOT Build Generator executed and synchronized');

console.log('\nAll 5 test suites PASSED with flying colors!');
