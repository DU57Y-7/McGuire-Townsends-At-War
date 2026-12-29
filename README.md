# McGuire–Townsends at War

**Archive release: v1.9**

Static family military-history archive and research workspace, designed for GitHub Pages.

## Structure
- `index.html`, `style.css`, `app.js` — public website.
- `data/people.json` — person profiles, relationships, source links and award/ribbon assignments.
- `data/sources.json` — permanent source register.
- `data/awards.json` — award names and official Australian Department of Defence links.
- `assets/documents/` — locally hosted service records and documentary copies.
- `assets/newspaper/` — newspaper page scans.
- `assets/portraits/` — portrait scans and extracts.
- Ribbon-bar SVGs are stored locally in the site assets.
- `assets/brand/` — poppy-and-gold insignia.
- `CHANGELOG.md` — release notes.

A source can be linked to multiple people. Keep one source record and list all relevant person IDs in its `people` array.

## Permanent identifiers
People use P001, P002, etc.; sources use S001, S002, etc. IDs are permanent and independent of book chapter order. Distinct people with the same name retain separate IDs and service numbers. On the People cards only, the two James Peter McGuires are labelled I (WWI, Service No. 639) and II (WWII, NX147243); their profile headings retain the name James Peter McGuire.

## Identity and relationship decisions
- Family relationships: Arthur William Townsend is the father of Ida Ellen Townsend; James Peter McGuire I is the uncle of James Peter McGuire II; Owen Patrick McGuire is the brother of James Peter McGuire II; Francis Kitchener Townsend is the uncle of Ida Ellen Townsend; and James Peter McGuire II is the husband of Ida Ellen Townsend.
- P002 is James Peter McGuire I, WWI, Service No. 639.
- Both J. McGuire portraits in *The Queenslander* issues of 3 June and 16 September 1916 are identified by the family as P002.
- P003 is the separate WWII James Peter McGuire, NX147243.
- P006 is Nell McGuire, formally recorded as Ida Ellen Townsend. Nell is her familiar name; do not use Nelly.
- Relationships are relative to James Peter McGuire and Ida Ellen (Nelly / Nel) McGuire. James and Nelly themselves have relationship value “—”.

## Editing data
Edit the JSON master files in `data/`, then run `python build_data.py` to regenerate `data.js`. The source register's `people` arrays are authoritative for source-to-person links; the build script derives each person's `sources` array automatically and validates IDs. Do not manually maintain duplicate source-link lists. Keep award names and ribbon asset filenames in matching order. Source IDs are permanent and are never renumbered to follow book chronology.

## GitHub Pages
The workflow in `.github/workflows/pages.yml` publishes the repository root on pushes to main. In Settings → Pages, set Build and deployment → Source to **GitHub Actions** if it is not already selected.

## Research integrity
Keep original scans distinct from crops. Record publication and page details for extracted images. Keep private or restricted personal records out of the public website unless publication is appropriate and authorised.


## Newspaper source grouping

The two *Queenslander* pages are the primary source records (S005 and S006). Each enhanced J. McGuire portrait crop is displayed as a related image under its matching full page, not as an independent source-register entry. The portrait records S008 and S009 remain hidden from the register for traceability. Both page scans and both portrait crops originate from State Library of Queensland OneSearch.

## Local document assets

The source register uses local paths under `assets/documents/` and `assets/newspapers/`. The repository must contain the files from the `mtw-assets-v1.10.zip` asset package at those exact paths for the links to resolve. The only intentionally external source links are the Australian War Memorial records.
\n## Evidence and awards\n- The source register records primary/secondary classification for each source. Classify contemporaneous records and original documents as primary; later interpretation and research summaries as secondary.\n- Medal and award assignments are researched family conclusions based on family knowledge, service records and award correspondence. Preserve the current assignments; do not remove or downgrade them merely because each individual medal is not represented by a separate source-register entry. Add supporting source links as further records are catalogued.\n- Nell McGuire's civil and family sources are being gathered and will be added as they become available. An empty source list is a temporary research state, not a data error.\n