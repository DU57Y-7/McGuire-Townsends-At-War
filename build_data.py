import json
from pathlib import Path
root = Path(__file__).parent
people = json.loads((root / 'data/people.json').read_text(encoding='utf-8'))
sources = json.loads((root / 'data/sources.json').read_text(encoding='utf-8'))
awards = json.loads((root / 'data/awards.json').read_text(encoding='utf-8'))
(root / 'data.js').write_text(
    'const PEOPLE = ' + json.dumps(people, ensure_ascii=False) + ';\n' +
    'const SOURCES = ' + json.dumps(sources, ensure_ascii=False) + ';\n' +
    'const AWARDS = ' + json.dumps(awards, ensure_ascii=False) + ';\n',
    encoding='utf-8'
)
print('Generated data.js')
