# tiktik

TikTok slideshow marketing automation skill for AI agents.

Generate AI images, add text overlays, post via Postiz, track analytics, and iterate based on what actually works.

## How It Works

```
Generate slides → Add text overlay → Post to TikTok → Track analytics → Improve hooks/CTAs → Repeat
```

The daily feedback loop cross-references TikTok views (Postiz) with conversion data (RevenueCat) to optimize for revenue, not just vanity metrics.

## Prerequisites

- **Node.js** v18+
- **Postiz** account — handles posting + analytics ([postiz.com](https://postiz.com))
- **Image generation** API (one of):
  - OpenAI (`gpt-image-1.5` recommended)
  - Stability AI
  - Replicate
  - Or bring your own images
- **RevenueCat** (optional) — conversion tracking for mobile apps

## Quick Start

```bash
# 1. Clone and install
git clone https://github.com/jinu4you/tiktik.git
cd tiktik
npm install

# 2. Set up environment variables
cp .env.example .env
# Edit .env with your API keys

# 3. Initialize project structure
node scripts/onboarding.js --init --dir tiktok-marketing

# 4. Validate config
node scripts/onboarding.js --validate --config tiktok-marketing/config.json
```

## Environment Variables

Set these in a `.env` file (see `.env.example`):

| Variable | Required | Description |
|----------|----------|-------------|
| `POSTIZ_API_KEY` | Yes | Postiz API key for posting and analytics |
| `OPENAI_API_KEY` | Pick one | OpenAI image generation |
| `STABILITY_API_KEY` | Pick one | Stability AI image generation |
| `REPLICATE_API_TOKEN` | Pick one | Replicate image generation |
| `REVENUECAT_V2_SECRET_KEY` | No | RevenueCat conversion tracking |

## Scripts

| Script | Description | Usage |
|--------|-------------|-------|
| `onboarding.js` | Init project structure / validate config | `npm run onboarding -- --init --dir tiktok-marketing` |
| `generate-slides.js` | Generate 6 slideshow images via AI | `npm run generate -- --config config.json --output posts/today/ --prompts prompts.json` |
| `add-text-overlay.js` | Add text overlays to slide images | `npm run overlay -- --input posts/today/ --texts texts.json` |
| `post-to-tiktok.js` | Post slideshow to TikTok via Postiz | `npm run post -- --config config.json --dir posts/today/ --caption "..."` |
| `check-analytics.js` | Pull per-post TikTok analytics | `npm run analytics -- --config config.json --days 3 --connect` |
| `daily-report.js` | Generate daily performance report | `npm run report -- --config config.json --days 3` |
| `competitor-research.js` | Manage competitor research data | `npm run research -- --dir tiktok-marketing --summary` |

## The 6-Slide Formula

1. **Hook** — stop the scroll
2. **Problem** — amplify the pain
3. **Discovery** — the turning point
4. **Transformation 1** — first result
5. **Transformation 2** — escalate
6. **CTA** — call to action

See [references/slide-structure.md](references/slide-structure.md) for hook formulas and templates.

## Feedback Loop

The daily report applies a diagnostic framework:

| Views | Conversions | Action |
|-------|-------------|--------|
| High | High | **SCALE** — make variations of winning hooks |
| High | Low | **FIX CTA** — hook works, downstream is broken |
| Low | High | **FIX HOOKS** — content converts, needs more reach |
| Low | Low | **FULL RESET** — try a different approach |

## Project Structure

```
tiktik/
  scripts/           # Automation scripts
  references/        # Strategy docs (slide structure, categories, analytics)
  SKILL.md           # Full AI agent instructions
  .env.example       # Environment variable template
  package.json
```

## Supported App Categories

- Home / Interior Design
- Beauty / Cosmetics
- Fitness / Body
- Productivity / SaaS
- Food / Recipe

See [references/app-categories.md](references/app-categories.md) for category-specific templates.

## License

MIT
