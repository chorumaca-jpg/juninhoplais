import MercadoPago from 'mercadopago'

export const mp = new MercadoPago({
  accessToken: process.env.MERCADO_PAGO_ACCESS_TOKEN!,
  options: { timeout: 5000 }
})
