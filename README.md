# McGuire–Townsends at War

**Archive release: v1.3**

A static family military-history archive and research workspace. The site is designed to be published with GitHub Pages and does not require a database or build framework.

## Open the website

Open `index.html` in a modern browser, or publish the repository root with GitHub Pages. The people, awards and source register are embedded in `data.js` for browser use. The editable source data is in `data/`.

## Archive structure

- `data/people.json` — person profiles, relationships, source links and award/ribbon assignments.
- `data/sources.json` — permanent source register. Source IDs are never renumbered.
- `data/awards.json` — award names and official Australian Department of Defence award pages.
- `assets/documents/` — uploaded service records and documentary copies.
- `assets/newspaper/` — full-page newspaper scans.
- `assets/portraits/` — individual portrait scans, including images whose identity is not yet confirmed.
- `assets/ribbons/` — ribbon-bar images used in the award displays.
- `assets/brand/` — the poppy-and-gold insignia replacing the former MT monogram on the cover and in the site header.
- `CHANGELOG.md` — release notes.

A single source can be linked to multiple people. Keep one copy of the source in the register and list all relevant person IDs in its `people` array.

## Permanent IDs

- People use `P001`, `P002`, etc.
- Sources use `S001`, `S002`, etc.
- IDs are assigned in research intake order and must not be changed to match book chapter order.
- Distinct people with the same name must have separate IDs and service numbers.
- If a photograph or identity is uncertain, preserve it as a candidate and say so; do not attach it as a confirmed portrait.

## Add a person

1. Add a person object to `data/people.json` using the next unused `P` ID.
2. Record the relationship to James Peter McGuire and Nelly (Nel) Townsend. Use `—` for the two reference people themselves. If the exact relationship is not established, say that it is unconfirmed rather than guessing.
3. Add source IDs to `sources` and the person's verified awards to `ribbons`.
4. Add matching ribbon filenames to `ribbon_assets` in the same order as the awards.
5. Run `python build_data.py`.

## Add a source

1. Copy the original document or image into the appropriate `assets/` folder.
2. Add the next unused source ID to `data/sources.json` with a descriptive title, relative file path, people IDs, source type and full citation.
3. Link the source ID from every relevant person profile.
4. Run `python build_data.py`.

## Add or change ribbon bars

1. Add the ribbon image to `assets/ribbons/` as a PNG.
2. Add the award title and key to the person's `ribbons` list in `data/people.json`.
3. Add the corresponding image filename (without `.png`) to `ribbon_assets` at the same position.
4. Confirm the award's official page in `data/awards.json`.
5. Run `python build_data.py`.

Ribbon bars are displayed in mounted rows of four, with a shorter row centred above. The awards list appears before the ribbon display.

## Rebuild the website data

```bash
python build_data.py
```

`data.js` is generated from the editable JSON files. Do not edit `data.js` directly.

## Research cautions

- The two WWI men named James Peter McGuire are separate people: service no. 639 (WWI) and NX147243 (WWII).
- The two J. McGuire portraits and the Queenslander newspaper entries are retained as unconfirmed candidates. The newspaper captions place a J. McGuire in a 34th Battalion context; this needs to be reconciled with the WWI James's 42nd and 49th Battalion service record before identification.
- Francis Kitchener Townsend's NAA record is B883, control symbol NX47932, barcode 4635177. The attestation page records 2 June 1940; the earlier draft date of 5 September 1940 should not be reused without independent verification.
- Nelly / Nel is the preferred display name for Ida Ellen Townsend. The formal name is retained as a searchable record name, not as the name she was known by.
- Relationship labels are relative to James Peter and Nelly (Nel) McGuire. Do not copy the older spreadsheet's relationships to the researcher into this field.
