# MotoAdesivos — Next.js 14 (App Router)

Loja de adesivos de moto com SEO, rotas, carrinho e checkout Mercado Pago (PIX/Cartão/Boleto). Pronto para deploy na Vercel.

## Rodar local
```bash
npm i
cp .env.example .env.local
npm run dev
```

## Deploy na Vercel
1. Suba este projeto no GitHub (ou importe o .zip).
2. Na Vercel: **New Project → Import** seu repositório.
3. Adicione variáveis de ambiente: `MERCADO_PAGO_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `NEXT_PUBLIC_STORE_NAME`, `NEXT_PUBLIC_WHATSAPP`, `SITE_URL`.
4. Deploy. Atualize `SITE_URL` com a URL final e redeploy.

## Checkout
- `POST /api/checkout` cria uma preferência (Checkout Pro). PIX priorizado.
- Webhook: `/api/webhooks/mercadopago?secret=MP_WEBHOOK_SECRET` (GET). Configure no Mercado Pago.

© 2025 MotoAdesivos
