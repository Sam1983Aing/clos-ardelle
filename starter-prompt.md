# Clos Ardelle starter prompt

This is the prompt for your own "flat thing that is secretly a 3D world" page. Paste it into Claude Code or Codex in an empty folder. It's my first message for Clos Ardelle (23 November), cleaned up, plus the trick that makes the transition work, written out so your first version gets the hard part right.

It gets you a first version, not the finished page. My first version was a 2 out of 10. The rest of the video is how it got from there to here, and the sheet has a prompt for each of those steps.

## Fill in the blanks first

Before you paste it, swap the words in [brackets]. Pick a flat thing that already belongs to your idea:

| Your product | The flat thing | The world behind it |
|---|---|---|
| A bottle of wine (mine) | The label | The vineyard on the hill |
| A concert | The ticket | The venue, from the crowd |
| An album | The cover art | The place on the cover |
| A coffee brand | The bag's illustration | The farm where it grows |
| A hotel | A postcard | The bay outside the window |

## What happens when you paste it

It works in five steps and stops after each one to show you what it made. Look at it, then say "looks good, go on with step 2" or tell it what's off.

| Step | What it does | What you see when it stops |
|---|---|---|
| 1. The world, rough | Builds the place in 3D from code, in simple shapes, with one camera spot for the drawing | A few stills of a blocky world. That's normal |
| 2. The drawing | Renders the world from that spot and turns the picture into a pen drawing | The drawing next to the 3D render it came from |
| 3. The object | Builds your product in a small studio and prints the drawing on it | The hero: your object, the drawing on it |
| 4. The way in | The scroll pushes into the drawing and comes out inside the world | The transition you can scroll back and forth |
| 5. The page | Three to five chapters in the same world, with copy and buttons | A landing page you can scroll from start to end |

Each step can take a while. Let it run and look before you say go.

---

## The prompt

```text
I want a landing page for [a fictional winery called Clos Ardelle]. The hero is [a premium
bottle of wine] in a calm studio. On [the label] there's a small hand drawing of [the
vineyard on the hill, with the house on top], a little abstract, like a pen sketch. As I
scroll toward [the label] it opens up and I enter that drawing, and the drawing turns into the
real 3D place. Then the page tells the story of [the estate, how the wine is made, and how to
visit or buy], chapter by chapter, all in the same 3D world.

Build it with plain HTML, CSS and JavaScript, three.js from a CDN, no build step, served by a
small local server. Lenis for smooth scrolling, GSAP for the text. Everything in the scene is
made in code: no photos, no downloaded textures, no 3D model files.

THE TRICK, READ THIS FIRST
The drawing on [the label] is not an image. It is a live render of the 3D world.
- Build the world first. Put one camera in it (call it C0) at the spot the drawing is seen
  from, and keep that camera as plain numbers.
- Render the world from C0 into a texture with colour and depth (render to texture,
  WebGLRenderTarget with a DepthTexture).
- Run that render through an ink outline shader: a line where the depth jumps (the edge of
  something in front of something else), a lighter line on creases and corners, and hatching
  (small parallel pen strokes) where the colour render is dark, cross-hatching where it is
  darker. Paper colour underneath.
- Print that drawing on [the label]. If the object is round, map the drawing with sin(angle)
  across the label so it looks flat when seen straight on, not stretched at the edges.
- When I scroll into the drawing, run the same shader full screen on the live world from the
  same camera, so the drawing and the world are the same picture and the swap can't be seen.
  Give the world camera an off-centre frustum so the full-screen render lines up exactly with
  the drawing's rectangle on screen, then ease it back to a normal lens as the camera starts
  to move.
- The paper on [the label] and the paper of the full-screen drawing must come out as exactly
  the same colour, so take the lighting off [the label] as I get close.
Build the world first and draw it second. If the world and the drawing are made separately,
they will never line up.

WORK IN STEPS AND STOP AFTER EACH ONE TO SHOW ME

STEP 1. THE WORLD, ROUGH
Build [the place] in 3D in simple shapes: the ground, the main building, rows or paths,
a few trees, a sky with a sun. Pick C0 so the view would make a nice small drawing. Make a
small script that renders any camera position in headless Chrome and saves a still (close
Chrome on every way out). Show me three or four stills, including C0.

STEP 2. THE DRAWING
Render from C0 to a texture and build the ink shader described above. Show me the drawing
next to the colour render it came from, and a close-up so I can see the hatching. The lines
should look hand drawn, a little heavier up close and lighter far away.

STEP 3. THE OBJECT
Build [the bottle] in the hero: a calm studio, soft light from one side, the object sharp and
believable, the drawing printed on [the label] with a little type around it like a real
[label]. A headline and one or two buttons on the side. Show me the hero on desktop and on a
phone.

STEP 4. THE WAY IN
Tie the transition to the scroll so I can stop anywhere and scroll back without a jump. The
camera pushes toward [the label] until the drawing fills the screen. The full-screen drawing
takes over on the same picture. Then the drawing turns into the real world, starting with
what is closest to the camera and spreading out from there, and the pen lines fade last.
Show me a short clip, forward and back.

STEP 5. THE PAGE
Keep one persistent 3D world for the whole page. Make [three to five] chapters, each with its
own camera spot and its own light (time of day works well as a chapter device, from morning
to night). The scroll moves the camera between them and blends the light. One short line of
copy per chapter, an elegant serif for the headlines, and a real call to action at the end
([book a visit] or [buy]). Show me every chapter as a still, then a clip of the whole scroll.

AT EVERY STEP
Check your own work in stills before telling me it's done. Keep a copy of each step in its
own folder (versions/step-1 and so on) so I can compare. Keep it running at 60 frames a
second on a laptop and tell me the frame rate.
```

---

## After the first version

Don't expect it to be good yet. Mine wasn't. Here is what I did next, in order, and every one of these has its own card with a prompt in the sheet:

1. **Ask for three options** whenever a section feels off, and let it build all three so you can switch between them in the browser. Pick one, or combine two.
2. **Make it real in code.** Ask for procedural textures with roughness and a normal map, every row a little different, wind through everything. Give your AI Meng To's skills library and tell it to use the right skill for each element.
3. **Ask it to score itself out of 10**, then tell it to work on the things it named. It's a bit generous with itself, so look too.
4. **Give it time.** Tell it how long to polish a section (I give each one at least 90 minutes) and let it keep going on its own.

Your result won't look like mine, and it shouldn't. The trick is the same whatever the object is.
