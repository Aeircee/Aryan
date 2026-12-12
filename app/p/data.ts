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
    };

export const PROMPT_SETS: Record<string, PromptSet> = {
  "1": {
    title: "Prompts",
    items: [
      {
        label: "Video Generation",
        content: `Keep the background and model 100% exactly the same. Just close the character’s mouth and give them a normal, cute smile. The character should slowly look in four directions, as if following the cursor.`,
      },
      {
        label: "Website Builder",
        content: `Create a single-page, full-viewport (100dvh) hero homepage matching the layout of the reference image, using SF Pro Display typography and a clean black-and-white UI over the looping video in this folder.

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

4. Serve the website on localhost and verify it in the browser.`,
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
};
