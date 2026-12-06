# Mood disorders editorial audit

Date: 2026-12-06. Scope: 12 mood guides, PR #70. AI-assisted editorial inspection, not professional medical review or exhaustive claim verification.

## Implemented refinements

- MDD: NICE NG222 section 1.5.3, informed preference for antidepressants in less severe depression.
- SAD: NICE NG222 section 1.4.39, uncertainty of light therapy efficacy.
- Unipolar vs bipolar: NICE CG185 section 1.2.1, distinguish referral from diagnosis.
- Emotional dysregulation: attribute subthreshold cyclothymia framework to DSM-5-TR.
- Mixed features: clarify observable change from baseline.
- PMDD: existing text already acknowledges continuous versus intermittent SSRI evidence; classification already described. No duplicate wording added.

## Sources checked in final pass

- https://www.nice.org.uk/guidance/ng222/chapter/Recommendations
- https://www.nice.org.uk/guidance/cg185/chapter/recommendations
- https://doi.org/10.1002/14651858.CD001396.pub4

## Outstanding

Verify remaining proposed refinements against primary sources: ICD-11 grief and cyclothymia continuity requirements, mixed episode reclassification, SAD-specific antidepressant evidence, and any new emotional blunting reference. Complete reference metadata and claim-level audit, crisis resource verification, and independent credentialed clinical review. Do not label content medically reviewed. Re-run formatting, typecheck, lint, build, CI and preview checks after edits.

## Reusable review protocol

1. Inventory routes and claims; distinguish formal criteria from illustrative descriptions.
2. Compare DSM and ICD separately against primary manuals.
3. Check treatment claims against guidelines and evidence, including contraindications and risk.
4. Verify citation metadata and claim support, crisis resources, non-diagnostic framing and cross-links.
5. Record findings, source, severity, correction and unresolved uncertainty.
6. Obtain independent professional review where feasible; record reviewer and date only after actual review.
7. Run technical checks and preview smoke tests before release.
