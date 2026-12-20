# D4S ArchVision AI — Delta Audit (GitHub repository inspection)

Date: 2026-12-20
Repository: https://github.com/shaheenarlington-cloud/rajuk
Branch: main

## Scope and method

Inspected the GitHub default-branch tree and available source files through the connected GitHub integration. No local checkout or executable build environment was available in this session. Therefore no TypeScript, test, build, dependency-audit, runtime, or HTTP smoke-test result is claimed.

The uploaded continuation prompt describes a substantially more advanced modular backend than the repository currently contains. The GitHub tree instead shows a small React/Vite application with one Express server, one client-side rule/calculation module, and no `server/modules/`, `tests/`, or existing `docs/` tree.

## Baseline confirmation — 10 known items

| Baseline item | Repository evidence | Verified state |
|---|---|---|
| Modular backend pipeline | No `server/modules/` directory; only root `server.ts` | NOT PRESENT |
| Automated tests and prior passing test suite | No `tests/` directory | NOT PRESENT; no test result can be confirmed |
| Documentation / SQL schema | No `docs/`, sequence diagram, schema blueprint or prior audit file | NOT PRESENT |
| Compliance report view | No `ComplianceReportView.tsx` in source tree | NOT PRESENT |
| Official regulatory ingestion | Client-side illustrative constants in `src/data/bnbcRules.ts`; no provenance schema | NOT INGESTED |
| Postgres/PostGIS, Redis, auth/RBAC | No database, cache or auth implementation in repository tree | NOT PRESENT |
| Geometry microservice / native CAD / IFC | No Python service, Shapely, GeoPandas or IfcOpenShell package | NOT PRESENT |
| Interactive Three.js scene | `BuildingVisualizer.tsx` is SVG-based; no Three.js dependencies | NOT PRESENT |
| Public source archive | Archive existed at repository root and under `public/`; both paths removed in this audit | REMOVED FROM CURRENT TREE; historical Git history may retain it |
| Persistence, chat history, branding, known UI bug | Saved projects use localStorage; chat client originally omitted history; legacy title strings existed; literal `{frontRoadWidth}` typo existed | localStorage remains; history request path and title/typo corrected; runtime not tested |

## Iteration 1 — A1 Security: remove source archive

**Inspected:** Git tree showed `d4s_dhakaarch_ai.tar.gz` at repository root and `public/d4s_dhakaarch_ai.tar.gz`.

**Change:** Deleted both tracked archive paths; added `*.tar.gz` to `.gitignore`; added `scripts/check-public-archives.mjs`; wired it into `npm run build` before Vite.

**Tests:** Not executable from this GitHub-only session. The source check is committed but has not been run locally.

**Verify:** Current tree re-fetch required to confirm both paths absent. Git history is not rewritten; prior commits may still contain the archive. If the archive contained credentials or other secrets, rotate them and consider history cleanup.

**Status:** PARTIAL — deletion commits succeeded; build-time guard committed; runtime/build verification unavailable.

## Iteration 2 — A2/A3 Security middleware

**Inspected:** Original `server.ts` used unbounded `express.json()`, did not disable `x-powered-by`, and did not set the required security headers or rate-limit the chat endpoint.

**Change:** Added 100 KB JSON body limit, disabled Express fingerprint header, added X-Content-Type-Options and Referrer-Policy plus additional baseline headers, and added an in-memory token bucket to `/api/gemini/chat`.

**Tests / Verify:** Not run. There is no test harness in the repository. The token bucket is process-local and is not suitable as a shared multi-instance production limiter. There is no `/api/compliance/evaluate` route to protect yet.

**Status:** PARTIAL — code committed, not runtime verified; compliance endpoint limiter remains blocked until endpoint exists.

## Iteration 3 — Chat history and branding

**Inspected:** `AiAssistant.tsx` did not send its existing message history; server created a fresh chat for every request. The greeting contained a literal `{frontRoadWidth}`. HTML title and metadata said DhakaArch AI.

**Change:** Client now sends recent chat turns; server maps them to Gemini history; corrected road-width interpolation; updated page title and metadata to D4S ArchVision AI.

**Tests / Verify:** Not run. Gemini model/API compatibility and live API credentials remain unverified.

**Status:** PARTIAL.

## Track A — Security & hygiene

- A1: PARTIAL — archive paths deleted; ignore and build guard committed; no build/runtime verification; historical Git history not purged.
- A2: PARTIAL — headers and JSON limit implemented; no runtime verification.
- A3: PARTIAL — chat token bucket implemented; compliance endpoint does not exist; multi-instance shared limiter absent.
- A4: PARTIAL — key is read in root server code only in inspected files; full-repository grep/build scan not executable here.
- A5: BLOCKED — no deterministic server-side compliance evaluator or `/api/compliance/evaluate` endpoint exists; current AI context includes client-supplied project/result data and cannot independently validate it.

## Track B — Regulatory accuracy

- B1: BLOCKED — no `server/modules/regulatoryRepository.ts`; current `BNBC_RULE_DATABASE` records do not carry the 15 mandatory provenance fields.
- B2: BLOCKED — no backend input validator or authoritative site/jurisdiction/road-width decision path.
- B3: BLOCKED — no verified CAAB OLS data or authoritative threshold mapping; do not infer clearance rules.
- B4: BLOCKED — no RegulatorySource enum or independent validator.
- B5: PARTIAL — `docs/REGULATORY_INGESTION_CHECKLIST.md` committed; ingestion remains blocked pending official sources.
- B6: BLOCKED — no rule-record verification test suite.

## Track C — calculations and geometry

- C1: BLOCKED — calculations are in `src/data/bnbcRules.ts`, use illustrative hardcoded FAR/MGC/setback assumptions, and have no automated tests. Do not treat as regulatory determinations.
- C2: BLOCKED — no `clipPolygonHalfPlane` implementation found.
- C3: BLOCKED — conversion constants are duplicated/hardcoded in client calculations; no canonical units module.
- C4: BLOCKED — no polygon geometry engine or robust concave offset implementation.

## Track D — mandatory modules

- D1: BLOCKED — current visualizer is SVG; Three.js dependencies and 3D scene absent.
- D2: BLOCKED — separate Python runtime is not available through this GitHub-only session; no geometry service exists.
- D3: PARTIAL — history transport was added; no persistence of conversation history across reloads and no runtime test.
- D4: BLOCKED — no server-side PDF report endpoint or PDF dependency.
- D5: BLOCKED — projects remain browser localStorage; no server CRUD or SQLite/PostgreSQL persistence.

## Track E — reporting and branding

- E1: BLOCKED — no 23-point compliance report implementation found.
- E2: BLOCKED — required disclaimer not verified across report/UI surfaces.
- E3: PARTIAL — `index.html` and `metadata.json` branding updated; no full-repository search/build verification.
- E4: BLOCKED — no SafeMarkdown component or test found.

## Track F — tests, docs, verification

- F1: BLOCKED — no `tests/` directory or compliance test suite; ≥30 tests not present.
- F2: BLOCKED — no integration smoke script.
- F3: BLOCKED — no executable environment in this session; `tsc`, Vite build and npm audit not run.
- F4: PARTIAL — ingestion checklist created; sequence diagram and SQL blueprint still absent.
- F5: PARTIAL — this delta audit records repository evidence and blockers; it is not the prior 13-section audit because that source document is not in the repository.

## Production readiness conclusion

**NOT PRODUCTION READY.** The current codebase is an early illustrative React prototype, not the modular compliance platform described in the continuation prompt. Its numeric zoning outputs must not be represented as official RAJUK/BNBC compliance. The highest-risk next work is to establish the backend module structure and source-backed regulatory repository, then move all calculations behind an independent validator. All official-rule ingestion remains blocked until official documents are supplied and reviewed.
