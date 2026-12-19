# FizikaLab — frontend (Next.js) + backend moduli (NestJS)

## Papkalar
- `backend/` — mavjud NestJS loyihangizga **ustiga qo'yiladigan** fayllar (`src/modules/topics`, `src/common`, `src/seed`, yangilangan `app.module.js` va `main.js`)
- `frontend/` — Next.js (App Router, JS, Tailwind v4)

## Backend
```bash
cd <sizning-nest-loyiha>
# backend/src ichidagilarni src/ ichiga nusxalang (app.module.js va main.js ni almashtiradi)
npm i @nestjs/swagger class-validator class-transformer
cp backend/.env.example .env   # ADMIN_API_KEY ni o'zgartiring
```
`package.json` ga skript qo'shing: `"seed": "npm run build && node dist/seed/seed.js"`
```bash
npm run seed     # 8 ta mavzu (qayta ishga tushirsa yangilaydi, takrorlamaydi)
npm start        # http://localhost:3000 ; Swagger: /docs
```
Admin so'rovlari (POST/PATCH/DELETE, GET /topics/admin/all) `x-admin-key: <ADMIN_API_KEY>` sarlavhasini talab qiladi. Keyinchalik haqiqiy auth qo'shilsa, `common/guards/admin.guard.js` ni almashtirish yetarli.

## Frontend
```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev          # http://localhost:3001
npm run test:physics # Arximed fizikasi birlik testlari
```

## Yangi simulyatsiya qo'shish
1. Hisoblarni `lib/physics/<nom>.js` ga yozing (React'siz, testlanadigan).
2. `components/simulations/<Nom>Simulation.jsx` yarating (default export).
3. `components/simulations/registry.jsx` ga `kalit: dynamic(() => import(...), { ssr: false })` qo'shing.
4. Mavzuning `simulationKey` maydoniga shu kalitni yozing (seed yoki admin orqali).
