'use client'
import Link from 'next/link'
import { useCart, cartSubtotal } from '@/lib/cart'
import { useMemo } from 'react'

export default function CartPage(){
  const { items, add, sub, remove, clear } = useCart()
  const subtotal = useMemo(()=> cartSubtotal(items), [items])
  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold">Seu carrinho</h1>
      {items.length===0 && (<div className="mt-6">Vazio. <Link href="/" className="underline">Escolher produtos</Link></div>)}
      <div className="mt-6 grid gap-4">
        {items.map(i=> (
          <div key={i.product.id} className="flex items-center gap-3 border rounded-xl p-3">
            <div className="flex-1">
              <div className="font-medium">{i.product.name}</div>
              <div className="text-sm text-neutral-500">{i.product.brand} • {i.product.model}</div>
              <div className="mt-1 font-bold">{i.product.price.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}</div>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-2 py-1 border rounded" onClick={()=>sub(i.product.id)}>-</button>
              <div className="w-8 text-center">{i.qty}</div>
              <button className="px-2 py-1 border rounded" onClick={()=>add(i.product,1)}>+</button>
              <button className="px-3 py-1 border rounded" onClick={()=>remove(i.product.id)}>Remover</button>
            </div>
          </div>
        ))}
      </div>
      {items.length>0 && (
        <div className="mt-8 grid gap-3 max-w-sm ml-auto">
          <div className="flex justify-between"><span>Subtotal</span><b>{subtotal.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}</b></div>
          <Link href="/checkout" className="px-4 py-2 rounded-xl bg-black text-white text-center">Ir para o checkout</Link>
          <button onClick={clear} className="px-4 py-2 rounded-xl border">Limpar</button>
        </div>
      )}
    </main>
  )
}
