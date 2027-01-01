# Cross-device Dossier rollout

Apply `supabase/migrations/20270101150930_cross_device_dossier_state.sql` in the target project's SQL editor **before deploying this application change**. Vercel Preview uses the separate preview Supabase project; production uses the Cosmic Dossier project. The migration is additive: no existing saved assessment, premium purchase, or attempt is modified. Run it once per project.

The new private table stores one versioned set of Person 1/Person 2 inputs and assessment selections per authenticated account. RLS restricts reads/inserts/updates to the signed-in owner; account deletion cascades. The report and charts are derived from those inputs, not uploaded. Paid PSY-5 and Evolutionary summaries remain account-verified report-only overlays.

Older birth details exist only on their original browser. Sign in there and choose **Import my local dossier** if the local profile belongs to you. This explicitly avoids silently uploading someone else's guest profile on a shared computer. Existing account selections take priority. Wait for the sync to finish before closing the tab or switching devices.

## Preview verification

1. Sign in on a new browser with saved assessment results but no local storage. Dashboard should wait for hydration, then offer View My Dossier. Open it without entering birth details.
2. Add/edit name, birth inputs, or a Person 2 profile. Wait for saving to finish. Open a separate browser context, sign in to the same account, and verify the inputs are restored.
3. On a fresh test account with no data, the dashboard should offer Build My Dossier only after the saved-data checks finish.
4. Sign out and sign into another account: the previous account's state must not be inherited. Guest browser data remains separate.
5. Retake a saved assessment; explicit Dossier selection remains authoritative. Adding a chosen saved result changes the selected result across devices.
6. If two devices edit concurrently, the later stale write must report a sync conflict, not silently overwrite the other device's work.
7. Verify unlocked paid summaries and PDF export; pricing, entitlement, and assessment scoring are unchanged.
