import { NextResponse } from 'next/server'
import { mp } from '@/lib/mp'

export async function POST(req: Request){
  try {
    const { items } = await req.json() as { items: { product: { id:string, name:string, price:number }, qty:number }[] }
    const preference = await mp.preference.create({
      body: {
        items: items.map(i=> ({
          id: i.product.id,
          title: i.product.name,
          quantity: i.qty,
          currency_id: 'BRL',
          unit_price: Number(i.product.price.toFixed(2))
        })),
        payment_methods: {
          default_payment_method_id: 'pix'
        },
        back_urls: {
          success: `${process.env.SITE_URL}/success`,
          failure: `${process.env.SITE_URL}/cancel`,
          pending: `${process.env.SITE_URL}/success`
        },
        auto_return: 'approved',
        notification_url: `${process.env.SITE_URL}/api/webhooks/mercadopago?secret=${process.env.MP_WEBHOOK_SECRET}`
      }
    })
    return NextResponse.json({ id: preference.id, init_point: preference.init_point || preference.sandbox_init_point })
  } catch (e:any) {
    console.error(e)
    return new NextResponse('Erro ao criar preferência', { status: 500 })
  }
}
