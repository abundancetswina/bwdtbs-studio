#!/bin/bash
# (made for lf02, 16 Dec 2026: change ep, frame total and paths) renders every missing lf02 chunk and pushes each one to lfwork as it finishes
cd /home/claude/bwdtbs-studio/remotion
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
for i in $(seq 0 12); do n=$(printf c%02d $i); a=$((i*1000)); b=$((a+999)); [ $b -gt 12900 ] && b=12900
 W=/home/claude/lfwork/work/lf02; [ -f $W/$n.mp4 ] && continue
 npx remotion render /root/bundle2 EpisodeWide /root/$n.mp4 --props='{"ep":"lf02"}' --frames=$a-$b --concurrency=1 --gl=angle --crf=16 --x264-preset=veryfast --muted --browser-executable=$B --log=info || { echo "FAIL $n"; continue; }
 cp /root/$n.mp4 $W/; (cd /home/claude/lfwork; git add -A; git commit -qm "lf02 chunk $n (frames $a-$b)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01Q7Z2dLS8p5Vtgz5M5ANjYE"; git push -q origin lfwork); date +"%T done $n"
done; echo ALLDONE
