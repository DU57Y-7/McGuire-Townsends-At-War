# McGuire–Townsends at War

**Archive release: v1.6**

Static family military-history archive and research workspace, designed for GitHub Pages.

## Structure
- `index.html`, `style.css`, `app.js` — public website.
- `data/people.json` — person profiles, relationships, source links and award/ribbon assignments.
- `data/sources.json` — permanent source register.
- `data/awards.json` — award names and official Australian Department of Defence links.
- `assets/documents/` — service records and documentary copies.
- `assets/newspaper/` — newspaper page scans.
- `assets/portraits/` — portrait scans and extracts.
- Ribbon-bar SVGs are sourced from Wikimedia Commons and linked directly from the award catalogue; source and licence details are available on each Commons file page.
- `assets/brand/` — poppy-and-gold insignia.
- `CHANGELOG.md` — release notes.

A source can be linked to multiple people. Keep one source record and list all relevant person IDs in its `people` array.

## Permanent identifiers
People use P001, P002, etc.; sources use S001, S002, etc. IDs are permanent and independent of book chapter order. Distinct people with the same name retain separate IDs and service numbers. In source-register references only, the two James Peter McGuires are labelled I (WWI, Service No. 639) and II (WWII, NX147243); their profile names remain unchanged.

## Identity and relationship decisions
- Family relationships: Arthur William Townsend is the father of Ida Ellen Townsend; James Peter McGuire I is the uncle of James Peter McGuire II; Owen Patrick McGuire is the brother of James Peter McGuire II; Francis Kitchener Townsend is the uncle of Ida Ellen Townsend; and James Peter McGuire II is the husband of Ida Ellen Townsend.
- P002 is James Peter McGuire I, WWI, Service No. 639.
- Both J. McGuire portraits in *The Queenslander* issues of 3 June and 16 September 1916 are identified by the family as P002.
- P003 is the separate WWII James Peter McGuire, NX147243.
- P006 is Nelly / Nel Townsend, formally recorded as Ida Ellen Townsend. Nelly / Nel is the name she was known by.
- Relationships are relative to James Peter McGuire and Ida Ellen (Nelly / Nel) McGuire. James and Nelly themselves have relationship value “—”.

## Editing data
Edit the JSON master files in `data/`, then run `python build_data.py` to regenerate `data.js`. Keep award names and ribbon asset filenames in matching order. Source IDs are permanent and are never renumbered to follow book chronology.

## GitHub Pages
The workflow in `.github/workflows/pages.yml` publishes the repository root on pushes to main. In Settings → Pages, set Build and deployment → Source to **GitHub Actions** if it is not already selected.

## Research integrity
Keep original scans distinct from crops. Record publication and page details for extracted images. Keep private or restricted personal records out of the public website unless publication is appropriate and authorised.
