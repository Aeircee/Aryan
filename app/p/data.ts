import { ASTRA_BUILD_GUIDE, type GuideDocument } from "./guideData";

export interface PromptItem {
  label: string;
  content: string;
}

export interface PromptSet {
  title: string;
  items: PromptItem[];
}

export type PromptPageEntry =
  | {
      kind: "prompts";
      title: string;
      description: string;
      items: PromptItem[];
    }
  | {
      kind: "guide";
      metaTitle: string;
      description: string;
      guide: GuideDocument;
    }
  | {
      kind: "download";
      metaTitle: string;
      description: string;
      title: string;
      subtitle: string;
      meta: string;
      buttonLabel: string;
      href: string;
      fileName: string;
    };

const CHARACTER_VIDEO_PROMPT = `Keep the background and model 100% exactly the same. Just close the character’s mouth and give them a normal, cute smile. The character should slowly look in four directions, as if following the cursor.`;

const WEBSITE_BUILDER_PROMPT = `Create a single-page, full-viewport (100dvh) hero homepage matching the layout of the reference image, using SF Pro Display typography and a clean black-and-white UI over the looping video in this folder.

Requirements:
1. Background Video (Seamless Ping-Pong Loop):
   - Use the \`.mp4\` video in the workspace as the direct full-bleed background (\`object-fit: cover\`, no extra background gradients, overlays, or canvas matting).
   - Generate a seamless ping-pong version of the video (\`start → end → reverse back to start\`) without duplicate turnaround frames so the loop plays continuously with zero jump or break.

2. Theme & Typography:
   - Use \`SF Pro Display\` (\`"SF Pro Display", -apple-system, BlinkMacSystemFont, "Inter", sans-serif\`).
   - Pure black-and-white UI styling (white pill buttons with solid black text, crisp white typography, zero blue accents, and zero sparkle icons/graphics).

3. Layout, Dino Copy & Instagram Links:
   - Make every button and navigation link (\`Aryan\`, \`HOME\`, \`ABOUT\`, \`CONTACT\`, \`SAY HELLO\`, \`MEET YOUR DINO\`) open \`https://www.instagram.com/aryanchaudharydesign/\` in a new tab (\`target="_blank" rel="noopener noreferrer"\`).
   - Top-left: White pill button reading \`Aryan\` (plain text only, no icon) next to a live updating local clock (\`HH:MM AM/PM\`).
   - Top-right: Navigation links \`HOME\`, \`ABOUT\`, \`CONTACT\`, and a white pill CTA button \`SAY HELLO\`.
   - Bottom-left: Subtle frosted pill badge \`YOUR FRIENDLY DINO\` above a bold 3-line uppercase stacked headline:
     \`LESS BORING.\`
     \`MORE ROARING.\`
     \`MEET DINO.\`
   - Bottom-right: Short 3-line Dino description (\`Fluffy fur, tiny teeth, and a curious gaze ready to brighten up your screen all day.\`) above a white pill button \`MEET YOUR DINO\`.

4. Serve the website on localhost and verify it in the browser.`;

export const PROMPT_SETS: Record<string, PromptSet> = {
  "1": {
    title: "Prompts",
    items: [
      {
        label: "Video Generation",
        content: CHARACTER_VIDEO_PROMPT,
      },
      {
        label: "Website Builder",
        content: WEBSITE_BUILDER_PROMPT,
      },
    ],
  },
  "5": {
    title: "Prompts",
    items: [
      {
        label: "Santa's Prompt",
        content: CHARACTER_VIDEO_PROMPT,
      },
      {
        label: "Website Builder",
        content: WEBSITE_BUILDER_PROMPT,
      },
    ],
  },
  "3": {
    title: "Prompts",
    items: [
      {
        label: "Hulk's Day",
        content: `I am uploading a character image. End-to-end — without redesigning, re-posing, restyling, or changing the character's likeness, lighting, shadows, or surface detail — transform this character into:
(A) a 4K 16:9 enhanced hero master frame,
(B) a complete flat animation-ready 2D/3D layered asset package + ZIP archive, and
(C) a complete, production-ready interactive Apple-editorial hero website built in pure HTML, CSS, and vanilla JavaScript (no React, Next.js, or external JS frameworks) with real-time WebGL 3D Z-axis head/neck turning, unified breathing, independent eye tracking, and curved-lid blinking.

CRITICAL RULE — PRESERVE EXACT LIKENESS & TEXTURE:
- Preserve exact facial structure, expression, pose, anatomy, proportions, shadows, contrast, highlights, and micro-texture (skin pores, fur, feathers, scales, fabric, or armor).
- Never apply aggressive bilateral/cartoon smoothing that turns glossy highlights chalky or washes out fine texture.
- If a second reference image is attached for color/palette matching, transfer only the palette accurately while keeping original shadows, brightness, contrast, and micro-detail intact; otherwise keep exact original colors.

================================================================
PHASE 1 — 16:9 4K PREPARATION & ARTIFACT-FREE RESTORATION
================================================================
1. Frame at 16:9 4K (3840x2160) by preserving the centered full character head-to-torso proportions (leave clean headroom above hair/ears/horns for a slim top nav bar) and seamlessly outpainting/extending the original studio backdrop to 16:9.
2. Restore clarity non-destructively: use chroma-only compression deblocking + damped iterative back-projection super-resolution (and subtle luminosity/micro-detail crispness where needed) so edges, hair, fur, and highlights stay razor-sharp with zero ringing or JPEG blocks.

================================================================
PHASE 2 — FLAT LAYERED ASSET PACKAGE ([character]_assets/ & .zip)
================================================================
Use the detected character name as \`[character]\`. Create ONE flat folder \`[character]_assets/\` (zero subfolders) and package it into \`[character]_assets.zip\`.
Export ALL PNGs at exact \`3840x2160\` (\`0,0\` alignment), genuine RGBA transparency (\`RGB = 0,0,0\` wherever \`alpha = 0\`), background-decontaminated fringes, speckle-cleaned edges, and connected-core protection (never punch holes into dark hair, shadows, eyes, or clothing):

1. \`background.png\` — Clean reconstructed 16:9 studio backdrop with zero character silhouette/remnants.
2. \`character_full.png\` — Clean full transparent cutout (strictly reference/onerror fallback only).
3. \`character_body.png\` — Torso, shoulders, and arms/limbs with a smooth behind-neck top bridge (gently dipped behind the collar/trap seam so tilting or breathing never pokes behind the neck).
4. \`character_neck.png\` — Reconstructed neck/throat overlapping cleanly behind both the jaw/chin and the top of \`character_body.png\`, with smooth lateral flank and bottom feathering so twisting never reveals sharp rectangular seams or gaps.
5. \`character_head.png\` — Head, hair/ears/horns/mane, brows, nose, mouth/whiskers with clean transparent eye-socket apertures so eyeballs sit naturally behind without CSS mask hacks.
6. \`eye_left_base.png\` & \`eye_right_base.png\` — Screen-left / screen-right convention; iris/pupil removed cleanly, sclera smoothly reconstructed and padded ~3-5 px behind the head socket rim.
7. \`iris_left.png\` & \`iris_right.png\` — Full 360-degree reconstructed iris + pupil + specular catchlights (including upper/lower arcs normally hidden under eyelids) so extreme downward/upward gaze never clips flat.
8. \`eyelid_left.png\` & \`eyelid_right.png\`, plus split \`eyelid_left_upper.png\`, \`eyelid_left_lower.png\`, \`eyelid_right_upper.png\`, \`eyelid_right_lower.png\` extending behind the brow/socket rim.
9. \`blink_left.png\` & \`blink_right.png\` — Seamless closed eyelids matched to surrounding skin/fur texture and lighting, with a natural curved closed-lash crease, cleanly feathered at the perimeter.
10. \`character_yaw_m15.png\`, \`character_yaw_m10.png\`, \`character_yaw_m5.png\`, \`character_yaw_0.png\`, \`character_yaw_p5.png\`, \`character_yaw_p10.png\`, \`character_yaw_p15.png\` — Clean \`±15°\` vertical Z-axis turnaround verification frames showing natural side profile volume without nose/cheek distortion.
11. \`[character]_layered.ora\` — Valid OpenRaster archive (\`(0,0)\` aligned layers, blink & reference layers hidden by default).
12. \`[character]_layered.psd\` — Valid Photoshop RGBA PSD matching layer names, bounds, and default visibility.
13. \`asset_manifest.json\` — Complete developer manifest containing:
    - Canvas dimensions, screen-left/right convention, ordered layer stack (\`zIndex\`, \`file\`, \`defaultVisible\`, \`canvasSize\`, \`contentBoundingBox\`, \`transformOrigin\`).
    - Head pivot, body breathing origin, empirically verified safe per-eye rest centers (\`restIrisCenter\`) & elliptical travel bounds, measured curved lash-crease polygon coordinates directly from \`blink_*.png\` pixel rows, yaw bounds (\`±15°\`), and \`reconstructedAreas\`.

================================================================
PHASE 3 — APPLE-EDITORIAL HERO WEBSITE (PURE HTML/CSS/JS)
================================================================
Create \`index.html\`, \`styles.css\`, \`character-rig.js\`, and \`app.js\` with cache-busting query strings (\`?v=...\`):
- Layout: Full-bleed \`100vw x 100dvh\` (\`overflow: hidden\`) editorial studio hero over \`background.png\` + a subtle ~44% bottom dark gradient scrim for foreground legibility.
- Top Navigation (\`z-index: 10\`):
  - Left: White pill badge (\`Aryan\`, linking to \`https://www.instagram.com/aryanchaudharydesign/\`) + live \`HH:MM AM/PM\` clock (\`tabular-nums\`, updates every 10s).
  - Center/Right: Uppercase nav links (\`HOME\` active, \`ABOUT\`, \`CONTACT\` with animated center-out underline) + right-aligned white \`SAY HELLO\` pill CTA, plus frosted-glass \`About\` and \`Contact\` modals.
- Bottom-Left Typography (\`SF Pro Display\`/\`SF Pro Text\`/\`Inter\` fallback):
  - Frosted-glass eyebrow pill (\`backdrop-filter: blur(10px)\`) + bold 3-line uppercase \`nowrap\` display headline (\`font-weight: 800\`, \`clamp(2.45rem, 5.1vw, 4.95rem)\`, \`line-height: 0.91\`, \`letter-spacing: -0.038em\`), ending in \`MEET [CHARACTER].\`, tailored purely to the character's identity/archetype.
- Bottom-Right Copy & CTA:
  - Fresh, punchy 3-line editorial character story (purely about the character's presence/vibe — NEVER mention 4K assets, rigging, layers, or code) + white rounded CTA pill (\`MEET YOUR [CHARACTER]\`).
- Character Stage:
  - Centered horizontally (\`left: 50%; bottom: 0; transform: translateX(-50%)\`), flush to bottom edge, cleanly sized across desktop, tablet (\`<=900px\`), and mobile (\`<=640px\`) with zero nav overlap.
  - Keep \`character_full.png\` hidden (\`display: none\`) strictly as an error fallback.

================================================================
PHASE 4 — REAL-TIME WEBGL SCULPTED RIG (character-rig.js)
================================================================
Build a responsive, zero-reflow (\`ResizeObserver\` + cached rects, clamped \`dt\` \`0.001-0.04s\`) interactive rig:
1. Unified Breathing Group: Wrap body, neck, and head inside ONE shared \`.rig-breath-group\` running a \`3.8s\` natural asymmetric breathing cycle (\`scaleX\`/\`scaleY\`/subtle lift) so chest, shoulders, neck, and head always move together as one connected body — never detaching at the collarbone.
2. Premultiplied WebGL Quality: Render the sculpted head/neck mesh in WebGL uploading \`ImageData\` with \`UNPACK_PREMULTIPLY_ALPHA_WEBGL = true\` and \`gl.ONE, gl.ONE_MINUS_SRC_ALPHA\` (zero dark/white halo seams or glowing collar outlines). Add an interior-masked 5-tap fragment sharpness pass and compact rear cranium/neck depth clamping (\`zEdge\`) so edges stay razor sharp at angles.
3. True Vertical Z-Axis Neck + Head Turning (\`±15°\` cap):
   - Model smooth, broad facial depth relief (forehead, brow, bridge of nose, cheekbones, jaw — NO sharp/pinched high-frequency nose spike that looks distorted from the side).
   - Rotate purely around the vertical turntable axis (NOT awkward flat XY-plane tilt) capped cleanly at \`±15°\`, keeping the lower neck welded at \`0°\` on the collarbone and smoothly ramping twist up through the neck (\`~85%\`) into the head (\`100%\`) using 2nd-order overshoot-free damped harmonic springs, plus subtle pitch (\`±4.5°\`).
4. Independent Per-Eye Tracking:
   - Compute screen-space vectors independently from each eye's manifest center, apply \`Math.tanh\` distance falloff and elliptical socket clamping within safe bounds, and smooth via exponential lerp (\`~16.5\` active, \`~6.2\` idle) so eyes lead head motion smoothly with zero jitter.
5. Curved-Lid Human Blink:
   - Avoid translucent ghost crossfades. Use curved \`clip-path: polygon(...)\` upper-lid sweep layers behind \`character_head.png\` gliding downward (\`-16px -> 0px\`) paired with full \`blink_left.png\`/\`blink_right.png\` closure (\`~70ms\` fast close, \`~12ms\` bottom touch, \`~145ms\` ease-out lift), randomized \`2.8-5.8s\` intervals, occasional double-blinks, saccade blinks on large jumps, and click/tap-to-blink.
6. Active/Idle, Touch & Fallbacks:
   - Smooth transition to calm idle breathing/sway/glances after \`2.6s\` stillness or \`mouseleave\`/\`blur\`; full touch support (\`pointerdown\`/\`pointermove\`), \`document.hidden\` pause, \`prefers-reduced-motion: reduce\`, DOM/static fallbacks, and clean \`destroy()\` on \`pagehide\`.

================================================================
PHASE 5 — MANDATORY VISUAL & LIVE BROWSER VERIFICATION
================================================================
Do NOT finalize until you visually inspect:
1. Cutout edges on pure dark, pure white, and checkerboard backgrounds (zero halos, zero missing dark pixels).
2. Composite rig alignment at \`-15°\`, \`0°\`, \`+15°\` Z-axis yaw, breathing peaks, extreme eye tracking directions, and full blink closure (zero collar split, zero distorted nose, zero clipped irises).
3. Live local server in browser across \`1440x900\`, \`1280x720\`, \`768x1024\`, and \`390x844\`: verify \`100%\` HTTP \`200\`, \`0\` console/WebGL errors, zero overflow/overlap, and inspect final screenshots directly.

[OPTIONAL NOTES FOR THIS CHARACTER — edit or delete]:
- Character name: Auto-detect from image
- Workspace path: Current workspace folder
- Extra color/vibe note: None`,
      },
    ],
  },
};

export const PROMPT_PAGES: Record<string, PromptPageEntry> = {
  "1": {
    kind: "prompts",
    title: PROMPT_SETS["1"].title,
    description: "Prompts collection #1",
    items: PROMPT_SETS["1"].items,
  },
  "2": {
    kind: "guide",
    metaTitle: "Astra Build Guide — Aryan Chaudhary Design",
    description:
      "How to build with GPT-6.3 Astra — setup, persistent mode, prompt templates, and rules by Aryan Chaudhary Design.",
    guide: ASTRA_BUILD_GUIDE,
  },
  "3": {
    kind: "prompts",
    title: PROMPT_SETS["3"].title,
    description: "Prompts collection #3",
    items: PROMPT_SETS["3"].items,
  },
  "4": {
    kind: "download",
    metaTitle: "Meridian Drive — Field Guide | Aryan Chaudhary",
    description:
      "Download the Meridian Drive 3D Web Game Field Guide (PDF, 43 pages).",
    title: "Meridian Drive",
    subtitle: "3D Web Game · Field Guide",
    meta: "PDF · 43 pages · 1.4 MB",
    buttonLabel: "Download PDF",
    href: "/guides/Meridian-Drive-Build-Guide.pdf",
    fileName: "Meridian-Drive-Build-Guide.pdf",
  },
  "5": {
    kind: "prompts",
    title: PROMPT_SETS["5"].title,
    description: "Prompts collection #5",
    items: PROMPT_SETS["5"].items,
  },
};
