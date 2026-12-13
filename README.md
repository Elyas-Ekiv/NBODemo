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
- Service: `nbodemo`
- Container port: **80** (exposed only — no host `80:80` bind; Dokploy proxy owns :80)
- In Dokploy Domains: attach your domain to service `nbodemo` / port `80`
- Health check: `GET /health` → `ok`

```bash
docker compose up -d --build
```

No environment variables required.

## Demo highlights

- Wealth & Markets — MSX pulse + “What does this mean to you?”
- Daily Market Bytes — retail news → MMF / Sukuk / cards / savings offers
- Internal Teams Bot — Corporate / Retail Cards / Strategy
- EN / عربي bilingual + RTL
- MSX vs editorial source badges + non-advisory compliance note
