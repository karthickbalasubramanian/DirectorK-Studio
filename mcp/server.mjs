#!/usr/bin/env node
// Director K Studio MCP server — built on the official open-source
// Model Context Protocol TypeScript SDK (MIT).
// Tools for cinematic planning: model catalog, film planning agent,
// camera presets, prompt enhancement, storyboard frames, render queue.
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const MODELS = [
  ["Seedance 2.5","video",80],["Muse Video 2.0","video",75],["Kling 4.5 Preview","video",70],
  ["HappyWan","video",65],["Higgsfield Isekai","video",60],["Genjutsu","video",55],
  ["Nano Banana 3","image",12],["Nano Banana 2.1","image",10],["Muse Image 2.0","image",12],
  ["Higgsfield Soul 2.0","image",14],["Higgsfield Soul Cinema","image",14],["Nano Banana Pro Inpaint","image",11],
  ["Seed Audio 1.5","audio",15],["Seed Audio 1.0","audio",12],["Eleven v4","audio",18],
  ["Eleven v4 Turbo","audio",14],["Qwen Audio 3.0","audio",12],["MiniMax Speech 2.8 HD","audio",16],
  ["Seed Speech","audio",10],
].map(([name,kind,cost]) => ({name,kind,cost}));

const CAMERAS = [
  ["Slow push in","Draw the audience closer; intimacy and revelation"],
  ["Orbit","Circle the subject; heroism and scale"],
  ["Tracking shot","Follow the action; energy and journey"],
  ["Crane up","Reveal a bigger world; awe and ending"],
  ["Handheld","Raw, alive, in the moment; realism"],
  ["Crash zoom","Punch into the emotion; shock and comedy"],
  ["Drone flyover","Epic scale from above; establishing"],
  ["Static frame","Let the scene breathe; stillness and dread"],
];

const server = new McpServer({ name: "director-k-studio", version: "1.0.0" });
const text = (t) => ({ content: [{ type: "text", text: t }] });

server.tool("list_models", "List all generation models in the Director K Studio catalog",
  { kind: z.enum(["all","video","image","audio"]).default("all") },
  async ({ kind }) => text(MODELS.filter(m => kind === "all" || m.kind === kind)
    .map(m => `${m.name} (${m.kind}, ${m.cost} credits)`).join("\n")));

server.tool("camera_presets", "List cinematic camera movement presets and when to use them", {},
  async () => text(CAMERAS.map(c => `${c[0]} — ${c[1]}`).join("\n")));

server.tool("plan_film", "Cinematic agent: turn a brief into a shot-by-shot film plan with models, camera moves and voiceover",
  { brief: z.string().min(3), shots: z.number().int().min(3).max(12).default(6),
    style: z.string().default("cinematic") },
  async ({ brief, shots, style }) => {
    const beats = ["Opening establishing shot","Introduce the hero","Rising tension","Turning point",
      "Emotional close-up","Action peak","Quiet aftermath","Final hero frame","Post-credit hook",
      "Flashback beat","Climax reveal","Closing wide"];
    const lines = [`FILM PLAN — ${brief}`, `Style: ${style} · ${shots} shots`, ""];
    for (let i = 0; i < shots; i++) {
      const cam = CAMERAS[i % CAMERAS.length][0];
      const model = MODELS[i % 6].name;
      lines.push(`Shot ${i+1} (${beats[i]}): ${cam} · ${model} · 5s · 16:9`);
      lines.push(`  Prompt: ${brief}, ${style} lighting, ${cam.toLowerCase()}, film grain, shallow depth of field`);
    }
    lines.push("", "Voice: Seed Audio 1.5 · Score: devotional strings + deep percussion",
      `Estimated credits: ${shots * 80 + 15}`);
    return text(lines.join("\n"));
  });

server.tool("enhance_prompt", "Enhance a rough idea into a director-grade generation prompt",
  { idea: z.string().min(3), camera: z.string().default("Slow push in") },
  async ({ idea, camera }) => text(
    `${idea}, ${camera.toLowerCase()}, cinematic lighting, golden-hour backlight, ` +
    `shallow depth of field, anamorphic lens flare, rich colour grade, film grain, 24fps motion`));

server.tool("storyboard_frame", "Generate a storyboard frame (SVG) for a shot",
  { shot: z.string().min(3), hue: z.number().int().min(0).max(360).default(28) },
  async ({ shot, hue }) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720">` +
      `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">` +
      `<stop offset="0" stop-color="hsl(${hue},85%,60%)"/><stop offset=".55" stop-color="hsl(${(hue+70)%360},80%,32%)"/>` +
      `<stop offset="1" stop-color="hsl(${(hue+140)%360},85%,10%)"/></linearGradient></defs>` +
      `<rect width="1280" height="720" fill="url(#g)"/>` +
      `<path d="M0 720 L0 520 L320 430 L640 500 L960 410 L1280 480 L1280 720 Z" fill="rgba(0,0,0,.55)"/>` +
      `<text x="48" y="668" font-family="sans-serif" font-size="34" font-weight="800" fill="white">${shot.replace(/[<>&]/g,"")}</text></svg>`;
    return text("data:image/svg+xml;base64," + Buffer.from(svg).toString("base64"));
  });

server.tool("supercomputer_queue", "Estimate render time and cost on the Director K supercomputer",
  { shots: z.number().int().min(1).max(100), quality: z.enum(["720p","1080p","4K"]).default("1080p") },
  async ({ shots, quality }) => {
    const per = quality === "4K" ? 9 : quality === "1080p" ? 4 : 2;
    return text(`${shots} shots at ${quality}: ~${shots * per} GPU-minutes across 8 nodes ` +
      `(~${Math.ceil(shots * per / 8)} min wall time), ${shots * 80} credits. Queue position: 1.`);
  });

server.tool("voice_script", "Write a voiceover script in the requested language style",
  { topic: z.string().min(3), language: z.enum(["Tamil","English","Hindi","Telugu"]).default("Tamil") },
  async ({ topic, language }) => text(
    `[${language} voiceover — ${topic}]\n` +
    `Line 1 (warm, slow): "Every story begins with a single frame."\n` +
    `Line 2 (rising): "This is ${topic} — told the Director K way."\n` +
    `Line 3 (powerful, pause before): "Cinema is not made. It is revealed."`));

server.tool("split_script", "Split a script into cinematic shots using a local Ollama agent (OLLAMA_HOST, OLLAMA_MODEL env), with built-in fallback",
  { script: z.string().min(20), shots: z.number().int().min(3).max(16).default(8) },
  async ({ script, shots }) => {
    const host = process.env.OLLAMA_HOST || "http://localhost:11434";
    const model = process.env.OLLAMA_MODEL || "llama3.1";
    try {
      const r = await fetch(host.replace(/\/$/, "") + "/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model, stream: false, messages: [
          { role: "system", content: "You are a film script breakdown agent. Reply only with lines: SHOT | camera motion | lighting | visual prompt" },
          { role: "user", content: `Split into ${shots} cinematic shots:\n\n` + script.slice(0, 6000) }] }) });
      if (!r.ok) throw new Error("Ollama " + r.status);
      const j = await r.json();
      return text("[Ollama " + model + "]\n" + j.message.content);
    } catch (e) {
      const parts = script.split(/\n\s*\n|(?=INT\.|EXT\.)/).map(x => x.trim()).filter(x => x.length > 12);
      const motions = ["Slow push in","Pan right","Crane up","Tracking shot","Handheld","Static frame","Orbit","Crash zoom"];
      const lights = ["Dramatic Noir","Devotional Gold","Natural Dawn","Neon Night","Teal & Orange"];
      const lines = (parts.length ? parts : [script]).slice(0, shots).map((x, i) =>
        `SHOT ${i + 1} | ${motions[i % motions.length]} | ${lights[i % lights.length]} | ` + x.replace(/\s+/g, " ").slice(0, 180));
      return text("[Built-in splitter — Ollama unreachable: " + e.message + "]\n" + lines.join("\n"));
    }
  });

await server.connect(new StdioServerTransport());
