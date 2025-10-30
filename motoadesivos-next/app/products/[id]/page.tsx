'use client'
import Image from 'next/image'
import Link from 'next/link'
import { getProduct } from '@/lib/products'
import { useCart } from '@/lib/cart'

type Props = { params: { id: string } }
export default function ProductPage({ params }: Props) {
  const p = getProduct(params.id)
  const { add } = useCart()
  if (!p) return <div className="max-w-4xl mx-auto p-6">Produto não encontrado.</div>
  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <Link href="/" className="underline">← Voltar</Link>
      <div className="grid md:grid-cols-2 gap-8 mt-6">
        <div className="relative aspect-square">
          <Image src={p.image} alt={p.name} fill className="object-cover rounded-2xl"/>
        </div>
        <div>
          <h1 className="text-3xl font-bold">{p.name}</h1>
          <p className="text-neutral-500 mt-1">{p.brand} • {p.model} • {p.finish}</p>
          <div className="mt-3 text-3xl font-black">{p.price.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}</div>
          <div className="mt-6 flex gap-3">
            <button onClick={()=>add(p,1)} className="px-4 py-2 rounded-xl bg-black text-white">Adicionar ao carrinho</button>
            <a className="px-4 py-2 rounded-xl border" href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP}?text=${encodeURIComponent('Quero saber mais sobre: '+p.name)}`} target="_blank">WhatsApp</a>
          </div>
        </div>
      </div>
    </main>
  )
}
