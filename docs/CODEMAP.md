# Codemap (A66)
- `frontend/src/pages/{admin,trainer,student}/*`: thin pages wrapping `PortalShell`. Page names must be unique across portals (`ls pages/*/`; A66 pages are prefixed `Admin`/`Trainer`/`Student`).
- `frontend/src/components/portal/ui51..ui62`: shared kits (unchanged). `ui51` `useGet/useAction/Loaded/Tabs/TabPanel`; `ui56` `Field/Card/Meter/TwoStep`; `ui57` `Banner/PageHeader/asArr/num/rec/str/parseCsv`; `ui58` `PersonPicker/useDirectory`; `ui59` `Go/ItemList/Panel/AssignmentPick/useTeachingCourses`; `ui60` `FormCard/Select/TickGroup`; `ui61` `AutoTable/FactList/TextFile/postDownload/useCourseList/useUnitOptions`.
- `components/portal/g66/`: `kit66` (`useStudentOptions`, `FindOne`, `Strip`, `rowsFrom`, `nameFrom`, `newestFirst`), desk files `*66.tsx`, `Desks66.tsx` (zero-prop entry points used by pages). Each file header lists its real routes.
- Older folders `components/portal/<name>65/`, `<name>64/` ... are per-router desks; see `docs/A65_BATCH_NOTES.md` and `docs/A66_BATCH_NOTES.md`.
- Wiring: `scripts/wire-desk.py A66 '[{portal,file,path,label,import,comp,roles?}]'`. `path` must be the full `/admin/...`, `/trainer/...` or `/student/...`. **Never start an admin slug with `f`** (`/admin/f` skips the role table). Tests: `src/lib/routes66.test.ts` (copy for the next batch).
- Register: `python3 scripts/fe-register.py --batch A67` then `python3 /mnt/skills/public/xlsx/scripts/recalc.py docs/MEASUR_FRONTEND_REGISTER.xlsx`. Needs `npm install` in `frontend/` (run in the foreground).
- Scanner rule: a list path must appear as a plain literal (`const p = \`${BASE}/jobs\``); query strings go in a second expression.
- Type check: `npx tsc --noEmit`; tests `npx vitest run`; build `npx vite build`.
- Backend (unchanged): `backend/src/routes/*.ts`, mounts in `backend/src/index.ts`.
