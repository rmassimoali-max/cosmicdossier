# CAT-PD-SF v1.1 source verification

Source: https://ipip.ori.org/newCAT-PD-SFv1.1Keys.htm

Reviewed November 29, 2026.

The published key lists 216 items across 33 scales, with static-form and CAT-PD identifiers, reverse-keyed items, and community (N=1269) and patient (N=628) alpha coefficients. Published scale scoring averages responses after applying 6 minus response to reverse-keyed items.

The repository's item identifiers, scale memberships and key directions matched a manually transcribed reference in the previous comparison. The automated live-source comparison passed in GitHub Actions run 46316220929 at commit ccaa1d4d4c82f962405e2d1b26cedac2aecadbac, including exact item text, identifiers, scale membership, key direction, reliability coefficients and sample sizes. Reproduce with `node scripts/verify-psy5-source.mjs`.

The five-domain aggregation, extra validity items and thresholds, display tiers and illustrative examples are site-specific additions, not published CAT-PD-SF scoring instructions. Published reliability coefficients do not establish reliability of these additions.

Preview browser testing reported successful checkout, autosave, submission, printing and saved-result recovery. Direct-result navigation was subsequently changed and requires preview retesting. Production activation and migrations are outside this verification record.
