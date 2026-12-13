// Lock the Character, Lock the Look — make.fun entry
// Writes one reusable AI video formula (<=1000 chars) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, no dependencies. Deterministic: same bytes on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original character (Pip) with fixed identity anchors, then numbered
// steps a first-time creator can run end to end: reference sheet, shot
// prompt template, continuity, sound/lip-sync, QC/export, troubleshooting.
const FORMULA = [
  "PIPLOCK Pip,9,3.5heads: round face,huge teal eyes,gap tooth,copper bob+2 mint clips,mustard hoodie,red scarf,navy shorts,sneakers; E8752A/1FA8A0/F2B705/243B6B.",
  "1 REF front/3-4/profile/back,6 expr,4 poses,hands,flat light,plain bg; 3 heroes. LoRA/adapter 20-30 captioned stills,w.8; else pin refs/shot.",
  "2 SHOT '[anchors verbatim]+[action/pose/expr]+[place/time]+[wide/med/close,lens,move]+[soft key,palette]+2D cel,clean line,16:9. Neg:new face/hair/outfit,extra fingers,text,morph' Brackets only.",
  "3 LOCK seed family,ref.75; wardrobe/props/bg fixed/scene; board first; cut on action,match eyeline; last frame=next first; regen drift.",
  "4 VOICE one clone:bright child alto,lisp,150wpm,same EQ. VO first,animate to it; ≤12 words,0.3s pauses; lip-sync plosives. Dialogue-16LUFS,amb-28,music-24,SFX on visible hits.",
  "5 QC deflicker,fix hands/eyes,upscale2x last,12→24fps holds,grain3%; H.264 1080p24,AAC320k,captions.",
  "FIX drift→↑ref↓motion; swap→restate+neg; lips→shorter,frontal; flicker→lock seed/bg.",
].join("\n");

if (!FORMULA.trim() || [...FORMULA].length > 1000) {
  throw new Error(`formula must be 1-1000 chars, got ${[...FORMULA].length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, FORMULA, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== FORMULA) {
  throw new Error("entry.txt does not match the validated formula");
}
console.log(FORMULA);
console.log(`\n[${[...FORMULA].length} chars]`);
