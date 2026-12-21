#!/bin/bash
# lf09 voices in chunks of 8 lines (Chatterbox grows in memory on long runs); each chunk is skipped if already done
cd /home/claude/bwdtbs-studio
python3 - <<'P'
import json
L=json.load(open('remotion/src/ka5/episodes/lf09_lines.json'))
for k in range(0,len(L),8): json.dump(L[k:k+8],open(f'work/lf09/chunk{k//8:02d}.json','w'),ensure_ascii=False,indent=1)
P
for f in work/lf09/chunk*.json; do
  d=${f%.json}; [ -f $d/voice.wav ] && continue
  /tmp/cbx/v/bin/python ka_docs/v6_voice_chatterbox.py $f $d > $d.log 2>&1 || echo "FAIL $f"
done
echo ALL_DONE
