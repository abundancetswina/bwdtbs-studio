#!/bin/bash
# renders every missing chunk (1000 frames) of a long-form episode and pushes each one to lfwork as it finishes (17 Dec 2026: takes arguments)
# usage: render_chunks.sh <ep> <total frames> <bundle dir> [max chunks this run]   (lfwork worktree at /home/claude/lfwork)
EP=$1; N=$2; BUNDLE=$3; MAX=${4:-99}; cd /home/claude/bwdtbs-studio/remotion; done_n=0
B=$(ls /opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell | head -1); W=/home/claude/lfwork/work/$EP; mkdir -p "$W"
for i in $(seq 0 $(((N-1)/1000))); do n=$(printf c%02d $i); a=$((i*1000)); b=$((a+999)); [ $b -ge $N ] && b=$((N-1))
 [ -f $W/$n.mp4 ] && continue; [ $done_n -ge $MAX ] && break
 npx remotion render $BUNDLE EpisodeWide /tmp/$EP$n.mp4 --props='{"ep":"'$EP'"}' --frames=$a-$b --concurrency=1 --gl=angle --crf=16 --x264-preset=veryfast --muted --browser-executable=$B --log=error || { echo "FAIL $n"; continue; }
 mv /tmp/$EP$n.mp4 $W/$n.mp4; done_n=$((done_n+1)); (cd /home/claude/lfwork; git add -A; git commit -qm "$EP chunk $n (frames $a-$b)"; git push -q origin lfwork); date +"%T done $n"
done; echo ALLDONE
