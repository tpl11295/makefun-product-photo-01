# The Product Photo Prompt Formula

[![make.fun](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/tpl11295/makefun-product-photo-01/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/tpl11295/makefun-product-photo-01/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

One reusable fill-in prompt formula plus one filled example that turns any
small product into a studio-quality e-commerce photo.

## Entry

**FORMULA:** [PRODUCT] on [SURFACE], [ANGLE] view, [LENS] at f/[APERTURE], [LIGHT] from [DIRECTION] at [TEMP], [BACKGROUND], [STYLE]. Keep reflections soft, edges sharp, one shadow, no hands, no text, no props.

**EXAMPLE:** Glossy black wireless earbuds in open charging case on white marble, 45° three-quarter view, 85mm at f/8, softbox from 45° left at 5600K, seamless grey paper, minimal premium, reflections soft.

## Why this formula

Every photographic decision is a labelled slot — product, surface, angle,
lens, light, direction, colour temperature, background, style — so whoever
fills it in is never left guessing, and a new product drops in with a few
word swaps. The guardrails lock the studio look (soft reflections, sharp
edges, one shadow, no hands, no text, no props), and the example proves
the formula on the hard case: a glossy product, where reflections usually
ruin the shot.

## How it works

`main.ts` writes the formula plus the filled example to
`/output/entry.txt` (409 characters, 60 words — inside the 1–780 character
gate and the 120-word cap), with a guard that fails loudly if the entry
ever leaves either limit.

## Competition

[The Product Photo Prompt Formula on make.fun](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
