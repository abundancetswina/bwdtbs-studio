#!/bin/bash
# Long videos in the RC card look (2 Jan 2027, lf11): 500-frame chunks, resumable; each finished chunk is pushed to the lfwork branch
# as work/<ep>/cNN.mp4 without checking that branch out (it is several hundred MB).
# usage: render_chunks_rc.sh <ep> <total frames> <bundle dir>     stop cleanly after the running chunk: touch work/<ep>/STOP
EP=$1; N=$2; BUNDLE=$3; R=/home/claude/bwdtbs-studio; W=$R/work/$EP/chunks; mkdir -p $W; cd $R/remotion
B=$(ls /opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell | head -1)
nf(){ ffprobe -v error -show_entries stream=nb_frames -of csv=p=0 "$1" 2>/dev/null | tr -d ,; }
push(){ ( cd $R; for t in 1 2 3; do timeout 100 git fetch -q --depth 1 --filter=blob:none origin lfwork || continue; T=$(git rev-parse FETCH_HEAD)
  export GIT_INDEX_FILE=/tmp/lfidx_$EP; rm -f $GIT_INDEX_FILE; git read-tree $T; git update-index --add --cacheinfo 100644,$(git hash-object -w $1),work/$EP/$(basename $1)
  C=$(git commit-tree $(git write-tree --missing-ok) -p $T -m "$EP $(basename $1)"); unset GIT_INDEX_FILE; timeout 300 git push -q origin $C:refs/heads/lfwork && break; done ); }
for i in $(seq 0 $(((N-1)/500))); do [ -f $R/work/$EP/STOP ] && { echo STOPPED; exit; }
 a=$((i*500)); b=$((a+499)); [ $b -ge $N ] && b=$((N-1)); F=$W/c$(printf %02d $i).mp4
 [ "$(nf $F)" = $((b-a+1)) ] && continue
 for try in 1 2; do timeout 1500 npx remotion render $BUNDLE EpisodeWide $F --props='{"ep":"'$EP'"}' --frames=$a-$b --concurrency=1 --gl=angle --crf=16 --x264-preset=veryfast --muted --timeout=240000 --browser-executable=$B --log=error; [ "$(nf $F)" = $((b-a+1)) ] && break; done
 [ "$(nf $F)" = $((b-a+1)) ] && { echo "$(date +%T) done $(basename $F)"; push $F >/dev/null 2>&1; } || echo "FAIL c$i"
done; echo ALLDONE
