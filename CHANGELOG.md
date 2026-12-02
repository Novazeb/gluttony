# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.3.0] - 2026-12-02

### Fixed
- **Contrast checker rounding:** `script/contrast.js` compared a ratio rounded to 2 decimals, so e.g. `#158a00` on white (4.4994:1) passed AA. It now compares the exact ratio.
- **Contrast checker alpha:** Translucent foregrounds were blended over white instead of the given background (`rgba(255,255,255,0.5)` on black reported 21:1 instead of ~5.3:1).
- **Contrast checker input validation:** Invalid HEX (`#zzz`) and out-of-range values now error instead of printing `NaN:1`.
- **Build home directory:** `script/build.js` used `USERPROFILE`, which does not exist on macOS/Linux; it now uses `os.homedir()`.
- **Test side effects:** `npm test` no longer writes into the real `~/.gemini/config`; the build runs against a temporary home.
- **Version drift:** Synchronized `plugin.yaml`, `__init__.py`, and all platform manifests to `2.3.0`; tests now require all manifest versions to match `package.json`.
- **Line endings:** `.gitattributes` keeps LF so running the build on Windows no longer dirties 8 tracked files; CI fails if generated adapters drift from the canonical skills.
- **Benchmark wording:** README now states the benchmark figures are hand-recorded, not measured.

## [2.2.0] - 2026-10-19

### Added
- **Structured Refactoring (`gluttony-refactor`):** Dedicated skill for behavior-preserving code restructuring (extract, inline, rename, move, consolidate) with a 4-phase protocol: Investigate → Baseline → Transform → Verify.
- **Slash Command (`/gluttony-refactor [path]`):** Activates structured refactoring with verification bracketing and blast radius analysis.
- **Build Pipeline Integration:** `script/build.js` compiles and distributes `gluttony-refactor` across all platform adapters, workspace `.agents/`, and global configurations.

## [2.1.0] - 2026-10-18

### Changed
- **Language-Agnostic Core:** Removed JavaScript-specific wording from Rule 6 (Simplicity Ladder) — now reads "native platform primitives over third-party packages" to cover all ecosystems.
- **Polyglot Audit Examples:** Expanded Axis 2 (Dependency Bloat) with Python (`requests` → `urllib`, `six`, `pathlib2`) and Go (`pkg/errors` → `%w`, `io/ioutil`) examples alongside existing Node.js entries.
- **Cross-Skill References:** Added bidirectional links between `gluttony-ui` and `gluttony-audit` for frontend bloat scanning and UI component auditing.
- **GEMINI.md Clarity:** Added canonical source note clarifying the 15-item summary is compressed from the full 16 rules in `skills/gluttony/SKILL.md`.

## [2.0.0] - 2026-10-14

### Added
- **Passive Bloat Hunter (`gluttony-audit`):** Dedicated read-only auditing skill scanning for YAGNI violations, speculative architecture, redundant third-party dependencies, and AI comment noise.
- **Slash Command (`/gluttony-audit [path]`):** Instant workspace or path audit returning a single-line-per-finding ranked deletion punch-list with impact summary.
- **Visual Benchmark Infographic (`assets/benchmark.png`):** High-resolution developer dashboard infographic replacing static benchmark table in README.

### Changed
- **Tri-Skill Platform Architecture:** Expanded build pipeline to automatically compile and distribute `gluttony`, `gluttony-ui`, and `gluttony-audit` across all platform adapters, workspace `.agents/`, and global configurations.
- **Strict English Documentation Standard:** Standardized 100% of repository markdown documentation, skills, and configuration specifications to English.

## [1.9.0] - 2026-10-13

### Changed
- **High-Density Directive Compression:** Refactored canonical `skills/gluttony/SKILL.md` from ~3.600 tokens down to ~1.835 tokens (-49% prompt weight) while preserving all 16 core rules, modes, and safety gates intact.
- **Pure UI Delegation:** Streamlined `coreSummary` across all 11 platform adapters to delegate UI, WCAG AA contrast, and layout completely to `gluttony-ui`.
- **Adaptive Step Guidance:** Updated Rule 2 to explicitly designate step lists as illustrative examples rather than fixed schema templates.
- **Enhanced Statusline & Commands:** Extended PowerShell and Bash statusline hooks to track modular skill paths; updated `/gluttony` slash command prompt with mode argument support ($ARGUMENTS).

## [1.4.0] - 2026-10-12

### Added
- **Operational Modes & Auto-Escalation:** Three intensities (`lite`, `full`, `strict`) with automatic one-line escalation for auth, payments, data migrations, and public APIs.
- **Rule Precedence Hierarchy:** Explicit collision resolution: Safety Gates > Correctness & Contracts > Lean Code > Communication & Hygiene.
- **Scope Boundaries:** Hygiene rules strictly isolated to modified code; untouched legacy comments, TODOs, and styling are preserved.
- **Contract Preservation & Dependency Discipline:** Rule 19 (*Preserve Existing Contracts*) and Rule 20 (*Dependency Discipline*).
- **Categorical Destructive Safeguards (Rule 17):** Protection against unconstrained queries (`UPDATE`/`DELETE` without `WHERE`), `TRUNCATE`, infra teardowns, and package publishing.
- **Head-to-Head Comparative Benchmark:** Interactive evaluation runner (`npm run benchmark`) measuring success rate, regressions, diff sizes, and token consumption.
- **Multi-Language Support & Step Flexibility:** Universal zero-ceremony enforcement in any language and flexible step limits.

### Changed
- **Modular UI Decoupling (gluttony-ui):** Separated frontend & accessibility rules into dedicated `skills/gluttony-ui` skill and `/gluttony-ui` slash command, keeping core `gluttony` focused purely on lean software engineering.
- Refactored Rule 10 into *Risk-Proportionate Verification* with explicit definition of non-trivial code modifications.
- Refactored Rule 5 into *Actionable Ending* with at most one next action.
- Refactored Rule 3 into *Progressive Disclosure* with safety overrides.

## [1.0.0] - 2026-10-11

### Added
- Initial public release of **Gluttony** by [Novazeb](https://github.com/Novazeb).
- Core 18 engineering rules (YAGNI, Answer-First, Cognitive Load Reduction, Comment Hygiene, Web UI Hygiene, Safety Gates).
- Universal multi-platform adapters: Cursor (.mdc), Windsurf, Claude Code, Cline, Devin, Grok, Kimi, Kiro, OpenClaw, OpenCode, Qoder, Gemini CLI, Antigravity.
- Built-in zero-dependency WCAG AA contrast checker utility (`script/contrast.js`).
- Automated verification and test suite (`script/verify.js` and `test/gluttony.test.js`).
