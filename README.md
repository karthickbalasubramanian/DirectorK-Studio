# Director K Studio

**Your entire film, in one studio.** An open-source AI cinema studio that runs
as a single HTML file — no build step, no dependencies. Open `index.html`
in any browser and direct.

Created by **Director K** ([@idirectork](https://www.instagram.com/idirectork)),
an AI filmmaker building toward Tamil cinema. AI cinema, Tamil soul.

## What's inside

### Film Studio — 20 modules
Projects · Characters · Worlds · Scenes · Shots · Storyboard · Sound ·
Staging · Shoot · Editor · Script · Grade · Distribute · Score · Poster ·
Producer · Dialogue · Continuity · Festival · Thumbnail

- Shot inspector: prompt, strength, camera motion, lighting, 2.39:1 ratio,
  lens simulator (14–135mm), model, duration
- Animated script preview (24 FPS · 4K) that plays the actual camera move
- Screenplay generation with Fountain + subtitle (.srt) export
- Generative film score (WebAudio) — Devotional, Thriller, Epic, Romance,
  Mass Entry
- Poster and YouTube thumbnail makers with download
- Dialogue scene player with per-character voices
- Continuity + first-2-seconds hook scoring
- Festival submission pack, distribution captions for every platform
- Film templates: Devotional Reel, Psychological Thriller, Music Video,
  Anime Short

### Studios and catalog
Home, Image, Video, Audio, MCP, Cinematic Agent, Supercomputer, Studios,
Community, Contests, Arena, Learn — with a 19-model catalog UI
(video / image / audio), credits, projects, and demo generation
(canvas image rendering, device text-to-speech, animated previews).

### MCP server (`mcp/`)
A real Model Context Protocol server on the official open-source MCP
TypeScript SDK, exposing cinematic tools to Claude, ChatGPT, Codex and any
MCP client: `list_models`, `camera_presets`, `plan_film`,
`enhance_prompt`, `storyboard_frame`, `supercomputer_queue`, `voice_script`.

```sh
cd mcp && npm install && node server.mjs
```

## Run it

```sh
# any static server, or just open the file
python3 -m http.server 8080
# then visit http://localhost:8080
```

## Honest status

This is a front-end studio with **demo rendering**. Model names in the
catalog refer to third-party models; connecting a real generation provider
API is the next milestone. Contributions welcome — see CONTRIBUTING.md.

## Licence

[MIT](LICENSE) — free to use, modify and build on. If you make a film with
it, credit Director K and tell us about it.
