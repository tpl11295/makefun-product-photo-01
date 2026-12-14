import { mkdirSync, writeFileSync } from "node:fs";

// Mechanism: guardrail-first slot formula. Every photographic decision is
// a labelled slot (product, surface, angle, lens, light, direction, colour
// temperature, background, style) plus hard studio guardrails: reflections
// soft, edges sharp, one shadow, no hands, no text, no props. The example
// proves the formula on the hard case — a glossy product where reflections
// usually ruin the shot — instead of an easy matte one, so the slots
// resolve into a scene that could actually be shot.
const entry = [
  "FORMULA: [PRODUCT] on [SURFACE], [ANGLE] view, [LENS] at f/[APERTURE], [LIGHT] from [DIRECTION] at [TEMP], [BACKGROUND], [STYLE]. Keep reflections soft, edges sharp, one shadow, no hands, no text, no props.",
  "EXAMPLE: Glossy black wireless earbuds in open charging case on white marble, 45° three-quarter view, 85mm at f/8, softbox from 45° left at 5600K, seamless grey paper, minimal premium, reflections soft.",
].join("\n");

// Guard: the gate is 1-780 characters and the brief caps the entry at
// 120 words, so fail loudly here instead of shipping an invalid entry.
const words = entry.trim().split(/\s+/).length;
if (entry.length < 1 || entry.length > 780 || words > 120) {
  throw new Error(`entry is ${entry.length} chars / ${words} words, gate needs 1-780 chars and at most 120 words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
