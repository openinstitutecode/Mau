# Next batch (A67): what to build, in order
Rules are in `CLAUDE.md`. A66 took the register to 1,981 of 1,990 features Done and 4,484 of 4,493 routes (99.8%) on hand-built screens. **Breadth is finished; do not hunt for more route gaps.** The remaining 9 routes:
| Route | What to do |
|---|---|
| GET `/api/applications/files/:documentId` | Add a document viewer to the admissions desk once a list of an application's documents exists (use `apiFetchBlob` + `openOrDownloadBlob`). |
| PATCH `/api/employers/logbook/:entryId/sign-off` | Needs a route that lists logbook entries by placement (`/api/insights` has stale-logbook counts only). Add a small backend list route, then an employer or attachment-officer sign-off screen. |
| POST `/api/registry-exams/assessments/:id/export` | Needs the id of an approved export request; find where those are listed in `exports` or `registry-exam-ops` and build a picker. |
| `developer-docs/openapi.json`, `ops/metrics.prom`, live43 `.ics` feed and captions webhook, `scorm/content/*`, `support-kb/bridge/inbound` | Machine endpoints: put on the register's "Not needed" sheet (`scripts/a50-server-side.json`). |

## Where the effort should go instead (depth)
1. **Run the A65 and A66 desks against a real backend** (`docs/A65_BATCH_NOTES.md` "Not done", `docs/A66_BATCH_NOTES.md` "Unverified shapes") and correct the guessed response shapes, loading, empty and error states, and validation messages.
2. Fix the `/admin/f` prefix in `lib/role-access.ts` (`canAccessPath`) to `/admin/f/`, then check which existing `/admin/f…` pages need a role entry.
3. 8 features remain Partial: LMS022, EXM011, QBN035, LIVE029, LIVE031, SUP001 (all machine or integration endpoints), OTH-employers, OTH-ops.
4. Follow-ups from earlier batches: push subscription, conference-submission listing, diagnostic confirm-skips, employer `industry-verify`, wiring `GuardianDashboardDesk`.
