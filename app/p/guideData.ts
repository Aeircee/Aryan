export type TextSegment =
  | string
  | {
      text: string;
      bold?: boolean;
      href?: string;
    };

export type GuideBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; segments: TextSegment[] }
  | { type: "table"; headers?: string[]; rows: string[][] }
  | { type: "code"; content: string; label?: string }
  | { type: "prompt"; content: string; label?: string }
  | { type: "ul"; items: TextSegment[][] };

export interface GuideDocument {
  icon: string;
  title: string;
  subtitle: string;
  lead: string;
  blocks: GuideBlock[];
  attribution: string;
}

export const ASTRA_BUILD_GUIDE: GuideDocument = {
  icon: "🔭",
  title: "astra-build-guide",
  subtitle: "How to build with GPT-6.3 Astra",
  lead: "OpenAI released GPT-6.3 Astra on 11 December 2026. On day one, people shared games, 3D scenes and videos made with one or two prompts. Here’s how they did it—and how you can try it yourself.",
  blocks: [
    { type: "h2", text: "The whole thing on one screen" },
    {
      type: "table",
      headers: ["STEP", "DO"],
      rows: [
        [
          "1",
          "Get access. Astra is in ChatGPT and Codex on Plus, Pro and Business. It is not on the free plan.",
        ],
        [
          "2",
          "Use a coding agent like Codex, not just the chat box. There, Astra can write files, run them and inspect the result.",
        ],
        [
          "3",
          "Write one clear goal. Say what you want to see, not how to code it.",
        ],
        [
          "4",
          "Give it a way to check its own work. Tell it to run the build, inspect it and fix what looks wrong.",
        ],
        [
          "5",
          "For big builds, turn on Persistent mode and give it a time budget.",
        ],
        [
          "6",
          "Give it real references: photos, a video or a sketch. Astra can now watch video and hear audio.",
        ],
        [
          "7",
          "Send one follow-up. Most “one-shot” builds had another message for polish.",
        ],
      ],
    },
    { type: "h2", text: "Key numbers" },
    {
      type: "table",
      rows: [
        ["Released", "11 Dec 2026"],
        ["API model name", "gpt-6.3-astra"],
        ["Persistent mode limit", "24 hours"],
        ["Usage compared with 6.2 on the same plan", "3x"],
        ["API price per 1M tokens (input/output)", "$8 / $40"],
      ],
    },
    { type: "h2", text: "Set up" },
    { type: "h3", text: "1 Get Astra" },
    {
      type: "p",
      segments: [
        "In the ChatGPT desktop app, select GPT-6.3 Astra below the message box. In Codex, use the model picker in the app or type /model in the CLI. If it does not appear in the CLI, update Codex first. The API model name is gpt-6.3-astra.",
      ],
    },
    {
      type: "p",
      segments: [
        { text: "DO THIS: ", bold: true },
        "Use Codex for anything you want to run: games, 3D scenes, sites or videos. The chat box is fine for questions, but a build needs a place where Astra can run its own code.",
      ],
    },
    {
      type: "p",
      segments: [
        { text: "SOURCE: ", bold: true },
        {
          text: "OpenAI: GPT-6.3 Astra, what is new",
          href: "https://learn.chatgpt.com/docs/whats-new/gpt-63-astra",
        },
      ],
    },
    { type: "h3", text: "2 Turn on Persistent mode for big builds" },
    {
      type: "p",
      segments: [
        "Persistent mode lets Astra work on one request for hours: it tries, checks the result and tries again without waiting for you. In the Codex app, choose GPT-6.3 Astra and press the infinity button (∞) next to the reasoning slider. It uses much more of your limit, so save it for builds that need it. Set the deadline to 24h, add the clock tool and leave reasoning effort unset. This is in beta.",
      ],
    },
    {
      type: "code",
      label: "JSON",
      content: `{
    "model": "gpt-6.3-astra",
    "background": true,
    "input": "YOUR TASK",
    "tools": [{ "type": "clock" }],
    "reasoning": { "experimental": { "persistent": { "deadline": "24h" } } }
}`,
    },
    {
      type: "p",
      segments: [
        {
          text: "OpenAI: Persistent reasoning",
          href: "https://developers.openai.com/api/docs/guides/persistent-reasoning",
        },
      ],
    },
    { type: "h3", text: "3 Delete your old rules" },
    {
      type: "p",
      segments: [
        "OpenAI recommends starting with your current prompt and removing broad rules about formatting, code style and frontend design one at a time. Astra does better with fewer of them. Keep only the rules your project really needs.",
      ],
    },
    {
      type: "p",
      segments: [
        "If you have an AGENTS.md or a long system prompt written for older models, trim it before you judge Astra.",
      ],
    },
    {
      type: "p",
      segments: [
        {
          text: "OpenAI: Using GPT-6.3, prompting best practices",
          href: "https://developers.openai.com/api/docs/guides/latest-model",
        },
      ],
    },
    { type: "h2", text: "The builds, and how to make your own" },
    { type: "h3", text: "A A game from one prompt" },
    {
      type: "p",
      segments: [
        "Matt Shumer got a full destruction game in one shot, and Angel got a Minecraft clone. Chubby made a GTA-style game with one prompt and one follow-up. All 35 of its 3D models were made in Blender with Python, and the game runs on Three.js.",
      ],
    },
    {
      type: "p",
      segments: [
        "Three.js runs in the browser, so Astra can open the game, take screenshots and fix what it sees. Blender has a Python API, which lets Astra make real 3D models with code.",
      ],
    },
    {
      type: "p",
      segments: ["Use this template and replace the text in capitals."],
    },
    {
      type: "prompt",
      label: "Prompt Template",
      content: `Build a playable 3D game in the browser with Three.js: GAME IDEA IN ONE SENTENCE.

Make every 3D model yourself in Blender with Python and export them for the game. No placeholder boxes.

The first screen is the game itself, not a menu or a landing page.

Add sound.

Before you finish: run the game, play it, take screenshots, and fix anything that looks broken or feels bad to play. Keep going until you would be happy to show it to someone.`,
    },
    {
      type: "p",
      segments: [
        "After the first result, send one follow-up with the three things that feel worst. That’s the “one follow-up” in most of these posts.",
      ],
    },
    { type: "h3", text: "B A long build that runs by itself" },
    {
      type: "p",
      segments: [
        "Pietro Schirano got a full racing game from one prompt using Persistent mode over 24 hours. Dominik Kundel from OpenAI got a 40-second film of a forest drive; Astra wrote its own renderer for it. He shared the full prompt.",
      ],
    },
    {
      type: "p",
      segments: [
        "From Dominik Kundel’s post, used with Persistent mode and a 6 hour budget.",
      ],
    },
    {
      type: "prompt",
      label: "Prompt Example",
      content: `Can you render a 40 second clip of driving through a sparse forest it was shot from the inside of a car from the POV of the driver. The sun is low at sunset from the left side. The scene should be photorealistic and cinematic with proper reflects and light artifacts created by the anamorphic lens. Make the scenery as awe inspiring as possible. Create your own custom renderer in C++ or Rust to render on GPUs. Work on this for 6h to get the best possible result you can achieve.`,
    },
    {
      type: "p",
      segments: [
        "Look at what’s in the prompt: a clear picture of the result, the exact length, the light and camera, one hard technical choice and a time budget. It also asks for “the best possible result”, so Astra keeps improving instead of stopping at the first version that runs.",
      ],
    },
    {
      type: "p",
      segments: [
        "Use the same shape: describe what you want to see, the length and style, one technical choice, and how many hours to spend.",
      ],
    },
    { type: "h3", text: "C A real place, rebuilt in 3D" },
    {
      type: "p",
      segments: [
        "Sharif Shameem from OpenAI had Astra rebuild the Sutro Baths in Blender. The building burned down in 1966, so Astra worked from old building plans and hundreds of old photos it found.",
      ],
    },
    {
      type: "p",
      segments: ["This is a template."],
    },
    {
      type: "prompt",
      label: "Prompt Template",
      content: `Rebuild PLACE as it looked in YEAR as a 3D scene in Blender.

First research it. Find floor plans, old photos and written descriptions, and save them in a references folder. Work from those, not from memory.

Then build the scene with Blender Python: structure first, then materials, light, people and small details.

Render a 60 second camera move through it.

After each render, watch your own video and compare it with the reference photos. List what is wrong, fix it, and render again.`,
    },
    {
      type: "p",
      segments: [
        "Give it your own photos if you have them: your room, your street or your old school. The more references you provide, the closer the result.",
      ],
    },
    { type: "h3", text: "D Give it a video, get something back" },
    { type: "h3", text: "E A world that runs itself" },
    {
      type: "p",
      segments: [
        "Ethan Mollick had Astra make a fantasy city that grows by itself, with an economy, people, quests and relationships. You can open it in your browser.",
      ],
    },
    {
      type: "p",
      segments: ["This is a template."],
    },
    {
      type: "prompt",
      label: "Prompt Template",
      content: `Build a browser simulation of WORLD (a town, a space station, a coral reef).

Every person in it has a name, a job, needs and relationships. Things happen without me: trade, friendships, problems, events.

Let me speed up time, click any person to see their story, and read a log of what happened.

Run it for a simulated year yourself and fix anything that gets stuck or boring.`,
    },
    { type: "h2", text: "The 5 rules behind every build" },
    {
      type: "ul",
      items: [
        [
          { text: "Describe the result. ", bold: true },
          "Say what you want to see, as if describing a shot in a film. You do not need to write the code plan.",
        ],
        [
          { text: "Ask it to check its work. ", bold: true },
          "“Run it, look at it, fix it” helps turn a demo into something better. OpenAI also recommends defining how to verify the result.",
        ],
        [
          { text: "Give it time. ", bold: true },
          "Try a time budget and ask for the “best possible result” instead of simply writing a longer prompt.",
        ],
        [
          { text: "Provide real references. ", bold: true },
          "Photos, plans and videos give it evidence to work from instead of relying on memory.",
        ],
        [
          { text: "Describe motion for animation. ", bold: true },
          "OpenAI’s guide recommends saying how things should move and asking it to check motion between frames.",
        ],
      ],
    },
    { type: "h2", text: "Be honest about the limits" },
    {
      type: "ul",
      items: [
        [
          "“One-shot” is what the builder said. Nobody checked these from outside. Expect one or two follow-ups.",
        ],
        [
          "Some builders had early access. These were all posted on day one, but not all were made then. Matt Shumer said he tested for a week. Two of the people featured here work at OpenAI.",
        ],
        [
          "Not every build came from Codex. Matt Shumer’s game is hosted on Spawn, and he is an investor in Spawn.",
        ],
        [
          "Persistent mode eats your limit. OpenAI says it can use a lot more tokens. Start with a short budget.",
        ],
        [
          "Prices and limits change. Check ",
          {
            text: "the pricing page",
            href: "https://learn.chatgpt.com/docs/pricing",
          },
          " before you plan around them.",
        ],
      ],
    },
  ],
  attribution:
    "Made by Aryan Chaudhary Design. Each build in this guide belongs to the person who posted it.",
};
