'use client'
import { useCart, cartSubtotal } from '@/lib/cart'

export default function CheckoutPage(){
  const { items, clear } = useCart()
  const total = cartSubtotal(items)

  async function pagar(){
    const res = await fetch('/api/checkout', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ items }) })
    if (!res.ok) { alert('Erro ao criar pagamento'); return }
    const data = await res.json()
    if (data.init_point) window.location.href = data.init_point
  }

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold">Checkout</h1>
      <div className="mt-4 space-y-2">
        {items.map(i=> (
          <div key={i.product.id} className="flex justify-between border-b py-2">
            <span>{i.qty}x {i.product.name}</span>
            <b>{(i.product.price*i.qty).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}</b>
          </div>
        ))}
        <div className="flex justify-between text-lg mt-4"><span>Total</span><b>{total.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}</b></div>
      </div>
      <div className="mt-6 flex gap-3">
        <button onClick={pagar} className="px-4 py-2 rounded-xl bg-black text-white">Pagar com Mercado Pago (PIX/Cartão)</button>
        <button onClick={clear} className="px-4 py-2 rounded-xl border">Limpar</button>
      </div>
    </main>
  )
}
