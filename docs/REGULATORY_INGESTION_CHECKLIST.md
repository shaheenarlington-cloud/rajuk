# Regulatory Ingestion Checklist — D4S ArchVision AI

**Status: BLOCKED — awaiting official source documents.** No numeric regulatory values have been promoted to verified status by this checklist.

## Required source documents and ingestion mappings

| Authority / document | Required official material | Required normalized fields |
|---|---|---|
| RAJUK DAP 2022–2035 | Gazette/official DAP text; mouza-wise FAR, MGC, setback and land-use tables; map layers and amendments | ruleId, authority, title, version, clauseRef, jurisdiction, zone, effectiveDate, parameter, value/condition, unit, applicability, exceptions, sourceReference, verificationStatus |
| Dhaka Imarat Nirman Bidhimala | Complete official rules, schedules, amendments and gazette publication details | Same 15-field rule schema; include schedule/table identifiers and territorial applicability |
| BNBC 2020 Part 3 | Official published text and applicable schedules for site planning, building planning and construction requirements | Same 15-field rule schema; preserve part, chapter, section, table and page references |
| BNBC 2020 Part 6 | Official published fire protection and life-safety provisions and applicable tables | Same 15-field rule schema; include occupancy, height, area and building-use applicability |
| CDA | Current official master-plan/zoning/building-control instruments and amendments | Same 15-field rule schema with CDA jurisdiction and zone geometry/source |
| KDA | Current official master-plan/zoning/building-control instruments and amendments | Same 15-field rule schema with KDA jurisdiction and zone geometry/source |
| RDA | Current official master-plan/zoning/building-control instruments and amendments | Same 15-field rule schema with RDA jurisdiction and zone geometry/source |
| CAAB | Official obstacle limitation surface (OLS) polygons, airport reference data, height surfaces and current clearance criteria | datasetId, authority, version, airport, geometry, horizontal/vertical CRS, elevation datum, effectiveDate, restrictionType, limit, unit, sourceReference, verificationStatus |

## Mandatory rule record schema

1. Rule ID
2. Authority
3. Title
4. Version
5. Clause/Ref
6. Jurisdiction
7. Zone
8. Effective Date
9. Parameter
10. Value/Condition
11. Unit
12. Applicability
13. Exceptions
14. Source
15. Verification Status

Allowed verification statuses: VERIFIED_OFFICIAL, VERIFIED_REFERENCE, INTERPRETED_PROVISION, ASSUMED_PRELIMINARY, NEEDS_VERIFICATION.

## Ingestion controls

- Preserve source document title, issuing authority, publication/gazette identifier, version, publication date, effective date, retrieval date and source URL or file checksum.
- Store the original source document and page/table/feature references alongside each normalized rule.
- Do not set VERIFIED_OFFICIAL unless a source reference and effective date are present and independently reviewed.
- Keep interpreted provisions distinct from verbatim official provisions.
- Do not infer missing values, interpolate zoning tables, or substitute values from another jurisdiction.
- Geospatial layers must record CRS, datum, geometry validity, scale/resolution and provenance.
- Require a second-person review and regression tests before a rule set is activated.

## Current ingestion state

**BLOCKED — awaiting official source documents.** The current repository contains a small client-side illustrative rule array in `src/data/bnbcRules.ts`; it is not an official regulatory repository and does not contain source/version/effective-date evidence sufficient for verified regulatory calculations.
