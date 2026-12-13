# NBODemo — AlSahm × NBO News Engine

Interactive dual-surface prototype for **NBO Hackathon 2026**: customer app feeds + Microsoft Teams intelligence bot.

## Local

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Dokploy (Compose)

In Dokploy, create a **Compose** application pointing at this repo.

- Compose file: `docker-compose.yml`
- Build context: repository root
- Port: **80** (service `nbodemo`)
- Health check: `GET /health` → `ok`

```bash
docker compose up -d --build
```

Optional: map a custom host port in Dokploy (e.g. `8080:80`) by editing the `ports` section.

No environment variables required.

## Demo highlights

- Wealth & Markets — MSX pulse + “What does this mean to you?”
- Daily Market Bytes — retail news → MMF / Sukuk / cards / savings offers
- Internal Teams Bot — Corporate / Retail Cards / Strategy
- EN / عربي bilingual + RTL
- MSX vs editorial source badges + non-advisory compliance note
