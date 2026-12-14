import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `NARA VOSS 29,168cm,slim 7.5-head;oval face,amber almond eyes,thick brows,left-jaw mole;chestnut bob,blunt fringe,silver left streak,right ear tucked.Wears teal#0F766E jacket,cream#FFF3D6 tee,charcoal#23272F cargos,red#D64545 shoes,brass hoop left ear.
1 REF 9-panel(front/3-4/profile/full/close/hands);LoRA ~1k steps or pin 4 refs;identity.75-.85,style.35.
2 SHOT anchor verbatim:"Nara Voss,amber eyes,left-jaw mole,chestnut bob,silver left streak,teal jacket,brass left hoop"+[action]+35mm key.Neg:new face,age shift,extra fingers,warped hands,outfit change,duplicate,text.
3 LOCK 1 seed/scene,reuse wardrobe+bg plate,CFG5-7,denoise.35-.5;last frame=next first;match eyeline/direction.
4 VOICE 1 clone/60s sample;≤12 words/4s,.3s pauses;lip-sync post-lock;dialogue-16LUFS,music-28,peak-1dBTP.
5 QC freeze eyes/hands/mole/earring/cut;2x upscale 1080x1920,24fps,H.264 16Mbps,captions≤42/line.
FIX drift:identity+.1,re-pin close ref|swap:cut,seed+1|lips:shorten,re-sync|flicker:denoise-.1,temporal.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
