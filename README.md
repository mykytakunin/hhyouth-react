# HHYOUTH cinematic React homepage

Production-ready Next.js / React / TypeScript концепт под атмосферное русскоязычное медиа о подростковой жизни в Гамбурге.

## Запуск
```bash
npm install
npm run dev
```

## Что внутри
- Next.js App Router
- TypeScript
- Framer Motion для reveal / parallax
- Lenis smooth scroll
- Tailwind подключен, но основной арт-дирекшн собран в `app/globals.css`, чтобы не превратить макет в суп из классов
- data-driven секции: `data/events.ts`, `data/people.ts`
- grain / vignette / blur / cinematic overlays
- responsive cinematic layout
- prefers-reduced-motion fallback

## Структура
`components/Hero.tsx` — главный cinematic hero
`components/EventsSection.tsx` — широкая сцена событий
`components/BestiarySection.tsx` — горизонтальный бестиарий
`components/MerchSubmitSection.tsx` — мерч и форма предложения
`components/GrainOverlay.tsx` — шум и виньетка
