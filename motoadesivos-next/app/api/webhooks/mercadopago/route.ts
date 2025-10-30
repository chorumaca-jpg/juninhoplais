import { NextResponse } from 'next/server'
import { mp } from '@/lib/mp'

export async function GET(req: Request){
  const url = new URL(req.url)
  const topic = url.searchParams.get('topic') || url.searchParams.get('type')
  const id = url.searchParams.get('id') || url.searchParams.get('data.id')
  const secret = url.searchParams.get('secret')
  if (secret !== process.env.MP_WEBHOOK_SECRET) return new NextResponse('forbidden', { status: 403 })
  if (topic === 'payment' && id) {
    const payment = await mp.payment.get({ id })
    console.log('Pagamento recebido', payment.status, payment.id)
  }
  return NextResponse.json({ ok: true })
}
export const dynamic = 'force-dynamic'
