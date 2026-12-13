# NBODemo — AlSahm × NBO News Engine

Interactive dual-surface prototype for the **NBO Hackathon 2026** pitch: customer app feeds + Microsoft Teams intelligence bot.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Demo highlights

- **Wealth & Markets** — MSX pulse, insights, “What does this mean to you?”
- **Daily Market Bytes** — retail news cards → best-fit NBO offers (MMF, Sukuk, cards, savings)
- **Internal Teams Bot** — Corporate / Retail Cards / Strategy lenses
- **EN / عربي** bilingual toggle with RTL
- Source badges (official MSX vs AlSahm editorial) + non-advisory compliance note

## Deploy (Dokploy / Docker)

```bash
docker build -t nbo-demo .
docker run -p 8080:80 nbo-demo
```

No environment variables required.
