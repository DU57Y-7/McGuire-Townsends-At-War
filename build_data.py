import json
from pathlib import Path

root = Path(__file__).parent
people = json.loads((root / 'data/people.json').read_text(encoding='utf-8'))
sources = json.loads((root / 'data/sources.json').read_text(encoding='utf-8'))
awards = json.loads((root / 'data/awards.json').read_text(encoding='utf-8'))

# The source register is authoritative for source-to-person relationships.
# Derive each person's source list at build time so the profile and register
# cannot silently drift apart.
person_ids = [p['id'] for p in people]
source_ids = [s['id'] for s in sources]
if len(person_ids) != len(set(person_ids)):
    raise ValueError('Duplicate person IDs in data/people.json')
if len(source_ids) != len(set(source_ids)):
    raise ValueError('Duplicate source IDs in data/sources.json')

known_people = set(person_ids)
for source in sources:
    unknown = set(source.get('people', [])) - known_people
    if unknown:
        raise ValueError(f"{source['id']} references unknown people: {sorted(unknown)}")

for person in people:
    person['sources'] = [
        source['id'] for source in sources
        if person['id'] in source.get('people', [])
    ]

# Keep the generated runtime dataset as the single output consumed by the site.
(root / 'data.js').write_text(
    'const PEOPLE = ' + json.dumps(people, ensure_ascii=False) + ';\\n' +
    'const SOURCES = ' + json.dumps(sources, ensure_ascii=False) + ';\\n' +
    'const AWARDS = ' + json.dumps(awards, ensure_ascii=False) + ';\\n',
    encoding='utf-8'
)
print(f'Generated data.js: {len(people)} people, {len(sources)} sources')
