# Clos Ardelle · a wine drawn from one hill

Clos Ardelle is a made-up family winery in the Rhône valley, and this is its landing page. It opens on a bottle in a sunny room, with a small pen drawing of the vineyard on the label. Scroll and you go into that drawing, the ink blows away, and you land on the real hill: the rows, the soil under the vines, the house, the family, the year in the vineyard, the cellar, the wines, the long table on the terrace and the house at night.

There isn't one photo, texture or 3D model file in it. Every vine, stone, barrel and glass is made in code when the page opens. I got the first version and the structure with Opus 5.5 in Claude Code, then GPT-6.3 Astra in Codex did the realism and the polish.

![Clos Ardelle, the hero: a bottle of red with a pen drawing of the vineyard on its label, a glass of wine and grapes on a table in the sun](preview.jpg)

**Live page:** https://sam1983aing.github.io/clos-ardelle/

**Detail sheet:** https://sam1983aing.github.io/clos-ardelle/sheet/

## The detail sheet

Every technique from the video, in the order it shows them, is in [`sheet/`](sheet/index.html) ([read it online](https://sam1983aing.github.io/clos-ardelle/sheet/)). It starts with my starter prompt, then 16 techniques, each with a plain definition, a clip from this page, the words to use and a prompt you can copy. Some of the prompts are my real messages, cleaned up from my dictation. At the end there are 30 words to know, one sentence each, and the 18 skills from Meng To's skills library sorted by the part of the page they worked on.

## The starter prompt

[`starter-prompt.md`](starter-prompt.md) is the prompt to build your own version: a flat thing that is secretly a 3D world. A label, a ticket, an album cover, a postcard. Paste it into Claude Code or Codex in an empty folder. It works in steps and stops after each one to show you what it made. It gets you a first version, not this page. The sheet has the prompts for the rest.

## Run it locally

It's plain HTML, CSS and JavaScript with no build step. Serve the folder and open it:

```bash
cd clos-ardelle
python3 -m http.server 8000
```

Then open http://localhost:8000/ for the page, or http://localhost:8000/sheet/ for the detail sheet. Opening `index.html` straight from the disk won't work, because the browser blocks the workers and modules the page loads.

It's best on a laptop or desktop with a recent Chrome, Safari or Firefox. It takes a few seconds to draw the world before the bottle appears.

## What's in the folder

This repo holds the compiled page, so you can browse it live: the same page as the approved version, with the code minified. It's not the source. The readable source isn't public, I'm keeping it for my course. What's free here is the sheet and the starter prompt.

| Path | What it holds |
|---|---|
| `index.html` | The page and its text |
| `*.css` | The styles, including the Herbier edition you see by default |
| `js/` | The page's code, minified |
| `js/hero/` | The bottle, the glass, the label drawing and the way into it |
| `js/world/` | The hill, the vines, the house, the cellar, the terrace, the sky and the chapters |
| `sheet/` | The detail sheet, its clips and its stills |
| `starter-prompt.md` | The starter prompt |
| `preview.jpg` | The picture at the top of this file |
| `NOTICE.txt` | The libraries and fonts the page uses, with their licences |

The page's own files are about 0.6 MB once compressed. With three.js, GSAP, Lenis and the fonts, a visit downloads about 1.1 MB. The clips in `sheet/` only load when you scroll to them.

## Credits and licences

- **The prompts are yours.** Use the starter prompt and the prompts in the sheet for your own pages, change them, share them.
- **The page is mine.** Its code, the clips and the stills are all rights reserved. They're here so you can look around, not to copy or reuse.
- **Clos Ardelle is fictional.** The family, the wines, the prices and the email address on the page are made up. There's nothing to order and no one to write to.
- **Skills:** the polish used skills from [Meng To's skills library](https://github.com/MengTo/Skills). The sheet links each one at the version I used.
- **Libraries**, loaded from CDNs: three.js 0.160.0 (MIT), GSAP 3.13 with SplitText (GreenSock standard licence), Lenis 1.1.14 (MIT).
- **Fonts:** Gambetta and Alpino from Fontshare, Jost and Poiret One from Google Fonts, each under its own licence.

Details are in [NOTICE.txt](NOTICE.txt).
