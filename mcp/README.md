# Director K Studio MCP Server

Open-source MCP server built on the official Model Context Protocol
TypeScript SDK (MIT). Gives Claude, ChatGPT, Codex and any MCP client
cinematic tools for Director K Studio.

## Run
```sh
npm install
node server.mjs
```

## Tools
- `list_models` — full 19-model catalog (video / image / audio)
- `camera_presets` — cinematic camera moves and when to use them
- `plan_film` — cinematic agent: brief → shot-by-shot film plan
- `enhance_prompt` — director-grade prompt enhancement
- `storyboard_frame` — SVG storyboard frame for a shot
- `supercomputer_queue` — render time and credit estimate
- `voice_script` — voiceover script writer

## Client config
```json
{
  "mcpServers": {
    "director-k-studio": {
      "command": "node",
      "args": ["director-k-mcp/server.mjs"]
    }
  }
}
```
