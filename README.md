# Noise Film — Official Remote MCP Server (`v1.3.0`)

Public, read-only **Model Context Protocol (MCP)** server for **[Noise Film](https://www.noisefilm.net)** — an independent commercial, film, AI & hybrid production, and Turkey line production company founded in Istanbul in 2020.

- **Remote MCP Endpoint (HTTP / JSON-RPC 2.0):** `https://mcp.noisefilm.net/mcp`
- **Discovery Manifest:** `https://mcp.noisefilm.net/.well-known/mcp.json`
- **LLMs.txt:** `https://mcp.noisefilm.net/llms.txt`
- **Website:** `https://www.noisefilm.net`
- **Contact:** `ceyhun@noisefilm.net` / `all@noisefilm.net` · `+90 212 939 93 75`

---

## Connect in Any MCP Client

No API key or authentication is required. Point any Remote MCP–compatible client (Claude, Cursor, Windsurf, custom agents) to `https://mcp.noisefilm.net/mcp`:

```json
{
  "mcpServers": {
    "noise-film": {
      "url": "https://mcp.noisefilm.net/mcp",
      "transport": "http"
    }
  }
}
```

> If your client uses `mcp-remote`, you can connect via:
> ```json
> {
>   "mcpServers": {
>     "noise-film": {
>       "command": "npx",
>       "args": ["-y", "mcp-remote", "https://mcp.noisefilm.net/mcp"]
>     }
>   }
> }
> ```

---

## Available Tools

| Tool | Description |
| --- | --- |
| `search_noise_works` | Search Noise Film commercials, AI/hybrid films, digital campaigns, documentaries, music videos, and vertical reels by brand, director, category (`brand`, `digital`, `doc`, `music`, `vertical`, `ai`), or keyword. |
| `list_directors` | Returns the 13 publicly featured roster directors (starting with Çağlar Mallı) plus guidance on Noise Film's wider off-roster local and international director network available upon brief. |
| `estimate_production_budget` | Provides rough indicative EUR budget guidance and flexible scope notes per project type (`ai`, `brand`, `digital`, `doc`, `coproduction`). All scopes and timelines vary per script and project. |
| `propose_production_options` | Suggests tailored creative production approaches (AI & Generative, Hybrid Live Action + AI/VFX, Agile / Table-Top / Stop-Motion, Full Commercial Package) and connects users directly with Noise Film producers. |
| `get_collaboration_contact` | Returns official contact channels (`ceyhun@noisefilm.net`, `all@noisefilm.net`, `+90 212 939 93 75`), Istanbul studio address, and Vimeo/social links. |

---

## Quick Verification (`curl`)

```bash
curl -s https://mcp.noisefilm.net/.well-known/mcp.json
curl -s https://mcp.noisefilm.net/llms.txt
```
