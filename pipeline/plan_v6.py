"""Read-only editorial preview. No rendering, account calls or state changes.
plan_v6.py       -> the next pair (JSON)
plan_v6.py 7     -> the next 7 pairs, one line each; warns when a lane holds fewer than 7 stories"""
import json, sys
from pathlib import Path
from collections import Counter

LANES = ['series', 'gospel']

def queue(topics, lane):
    return [t for t in topics if t.get('lane') == lane and t['status'] == 'queued']

def select(topics, day=0):
    if any(n != 1 for n in Counter(t['n'] for t in topics).values()):
        raise ValueError('Resolve duplicate topic numbers before selection.')
    result = {}
    for lane in LANES:
        items = queue(topics, lane)
        if len(items) <= day:
            raise ValueError(f'Refill the {lane} queue in passage order.')
        result[lane] = items[day]
    return result

if __name__ == '__main__':
    topics = json.loads(Path(__file__).with_name('topics.json').read_text(encoding='utf8'))['topics']
    if len(sys.argv) > 1:
        for d in range(int(sys.argv[1])):
            pair = select(topics, d)
            print(f"{d + 1}. " + '  +  '.join(f"q{pair[l]['n']} {pair[l]['title']} ({pair[l]['passage']})" for l in LANES))
    else:
        print(json.dumps(select(topics), indent=2, ensure_ascii=False))
    for lane in LANES:
        left = len(queue(topics, lane))
        if left < 7:
            print(f'WARNING: only {left} stories left in the {lane} lane; add the next passages in order.', file=sys.stderr)
