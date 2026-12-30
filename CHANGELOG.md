# Changelog

## v1.11 — 30 December 2026
- Added P007 John Thomas Bentley (AIF Service No. 664), his Townsend family connection, and five family-confirmed awards.
- Added catalogue entries for his NAA service dossier, physical grave photograph, supplied Daily Telegraph article and Trove newspaper item; the Find a Grave screenshot is supporting detail for the grave photograph, not a separate source.
- Ensured family-only profiles such as Nell remain at the end of the People list when further service profiles are added.


## v1.9 — 29 December 2026
- Added I / II identifiers to the two James Peter McGuire cards and source-person filter labels only; profile headings continue to show James Peter McGuire.
- Removed all external source links except the two Australian War Memorial records (embarkation roll and Roll of Honour).
- Restored direct local PDF paths for the Arthur William Townsend WWI record and the three WWII Nominal Roll certificates. Corrected the Francis source to point to his local Nominal Roll certificate rather than mislabelling it as the NAA service dossier.
- Sources with missing local copies are now citation-only rather than sending visitors to external search pages. The missing JPM I NAA PDF, FKT NAA dossier and two SLQ newspaper pages / portrait crops still need to be added to the repository assets before they can open locally.


## v1.8 — 29 December 2026
- Fixed Ida Ellen (Nel) Townsend's display name in both the runtime data and JSON catalogue; the profile and people card now use the same canonical data.
- Restored the four supplied SLQ OneSearch image assets as direct State Library digital item links: two complete newspaper pages and two matching portrait crops. Linked S005/S006 to the original full-page scans and S008/S009 to the supplied portrait crops; added OneSearch catalogue search links and collection attribution.
- Added a full mobile layout pass for the header, people grid, source filters and rows, profile dialog, photo gallery and ribbon rack. Removed ribbon borders and retained uniform bars with clear spacing.


## v1.7 — 29 December 2026
- Repaired the Sources tab using delegated click handling, explicit panel visibility and deep-link-aware tab state; added cache-busting for app and stylesheet.
- Changed the family profile display name to Ida Ellen (Nel) Townsend.
- Replaced the WWI Victory Medal ribbon with the Allied Victory Medal ribbon-bar SVG, representing the common official ribbon used by the British-issued medal awarded to Australians.
- Standardised ribbon-bar dimensions and spacing so every bar is the same size, separated by a clear 4px gap.


## v1.6 — 29 December 2026
- Moved the source register into its own tab, hidden until Sources is selected.
- Added filters for person, war and document type.
- Replaced generational relationship labels with the specified direct family relationships.
- Expanded the JPM I source register to include the NAA service dossier, AWM embarkation roll, AWM Roll of Honour, both Queenslander issues and both portrait references; linked the WWII nominal-roll certificate to JPM II.
- Added a 1px separation between ribbon bars and retained the official British-issued Victory Medal ribbon awarded to Australians.


## v1.5 — 29 December 2026
- Restored ribbon displays using existing ribbon-bar SVG files hosted by Wikimedia Commons; each ribbon remains clickable through to the Australian Department of Defence award page.
- Added source-register-only labels James Peter McGuire I (WWI, 639) and James Peter McGuire II (WWII, NX147243); profile display names remain unchanged.
- Repaired the Francis Kitchener Townsend, James Peter McGuire (WWII) and Owen Patrick McGuire service-record PDF paths.
- Made external source links available from individual profiles as well as the master source register.
- Removed broken portrait-image embeds until the original portrait files are present in the repository; the source citations remain in the register.


## v1.4 — 29 December 2026
- Recorded both J. McGuire portraits in the 1916 *Queenslander* Expeditionary Force issues as James Peter McGuire I (WWI, Service No. 639), as identified by the family.
- Updated S005, S006, S008 and S009 descriptions and citations; removed uncertain-attribution language.
- Kept the WWI James (P002) separate from the WWII James (P003, NX147243).
- Corrected relationship labels for all six displayed profiles.
- Removed dead local file links from source records where the underlying file is not currently in the repository; citations remain visible.
- Added editable JSON master data files.
- Added GitHub Actions deployment workflow for GitHub Pages.
- Retained the poppy-and-gold insignia.

## v1.3
- Initial GitHub-ready website and research archive.
\n\n## v1.10 — 29 December 2026\n- Made `data/sources.json` the authoritative source for person-to-source relationships; `build_data.py` now derives each person's linked source IDs and validates unique IDs and valid person references.\n- Added a Python build step to GitHub Pages deployment so the runtime `data.js` is regenerated from master JSON on every deployment.\n- Synchronised all six people with the 26 source records, preserving all source IDs and the current 21 primary / 5 secondary classifications.\n- Corrected P006 display name to Nell McGuire, retaining Ida Ellen Townsend as formal name; corrected P003's familiar-name wording to Nell.\n- Preserved existing medal assignments as researched family conclusions supported by family knowledge, service records and award correspondence.\n- Documented that Nell's source list is intentionally pending further civil and family records.