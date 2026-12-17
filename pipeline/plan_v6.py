"""Read-only editorial preview. No rendering, account calls or state changes."""
import json
from pathlib import Path
from collections import Counter

def select(topics):
    counts = Counter(t['n'] for t in topics)
    if any(n != 1 for n in counts.values()):
        raise ValueError('Resolve duplicate topic numbers before selection.')
    result = {}
    for lane in ['series', 'gospel']:
        item = next((t for t in topics if t.get('lane') == lane and t['status']=='queued'),None)
        if not item:
            raise ValueError(f'Refill the {lane} queue in passage order.')
        result[lane] = item
    return result

if __name__ == '__main__':
    payload=json.loads(Path(__file__).with_name('topics.json').read_text(encoding='utf8'))
    print(json.dumps(select(payload['topics']),indent=2,ensure_ascii=False))
