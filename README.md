# Lock the Character, Lock the Look

[![make.fun · u-jackxyz72-lock-the-character-lock-the-look-5384e976](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/Sompong1933/makefun-lock-the-look/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/Sompong1933/makefun-lock-the-look/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)

Bounty: https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976

A dense, reusable character-consistency formula for AI video generation: an original character (Nara Voss) locked by reference sheet / LoRA, a verbatim shot-prompt anchor with negative prompt, seed/wardrobe/background continuity, one voice clone with lip-sync and loudness targets, QC/finishing specs, and quick fixes for drift, face swap, lip-sync and flicker. Output is 996 characters (limit 1,000).

## Output

> NARA VOSS 29,168cm,slim 7.5-head;oval face,amber almond eyes,thick brows,left-jaw mole;chestnut bob,blunt fringe,silver left streak,right ear tucked.Wears teal#0F766E jacket,cream#FFF3D6 tee,charcoal#23272F cargos,red#D64545 shoes,brass hoop left ear.
> 1 REF 9-panel(front/3-4/profile/full/close/hands);LoRA ~1k steps or pin 4 refs;identity.75-.85,style.35.
> 2 SHOT anchor verbatim:"Nara Voss,amber eyes,left-jaw mole,chestnut bob,silver left streak,teal jacket,brass left hoop"+[action]+35mm key.Neg:new face,age shift,extra fingers,warped hands,outfit change,duplicate,text.
> 3 LOCK 1 seed/scene,reuse wardrobe+bg plate,CFG5-7,denoise.35-.5;last frame=next first;match eyeline/direction.
> 4 VOICE 1 clone/60s sample;≤12 words/4s,.3s pauses;lip-sync post-lock;dialogue-16LUFS,music-28,peak-1dBTP.
> 5 QC freeze eyes/hands/mole/earring/cut;2x upscale 1080x1920,24fps,H.264 16Mbps,captions≤42/line.
> FIX drift:identity+.1,re-pin close ref|swap:cut,seed+1|lips:shorten,re-sync|flicker:denoise-.1,temporal.

## Run

```sh
node main.ts
# writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt if set)
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Node 22+, no network, no dependencies. MIT licensed.
