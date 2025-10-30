'use client'
import Image from 'next/image'
import Link from 'next/link'
import { PRODUCTS } from '@/lib/products'
import { useCart } from '@/lib/cart'

export default function Home() {
  const { items } = useCart()
  return (
    <main className="max-w-7xl mx-auto px-4 py-10">
      <header className="flex items-center gap-4">
        <Link href="/"><h1 className="font-black text-2xl">MotoAdesivos</h1></Link>
        <div className="ml-auto flex items-center gap-3">
          <Link className="underline" href="/cart">Carrinho ({items.reduce((a,b)=>a+b.qty,0)})</Link>
        </div>
      </header>

      <section className="grid md:grid-cols-2 gap-8 mt-10">
        <div>
          <h2 className="text-4xl font-black leading-tight">Adesivos ABSURDOS pra sua moto</h2>
          <p className="mt-3 text-neutral-600">Resistentes a UV/água e aplicação fácil. Kits por modelo e personalizados.</p>
          <div className="mt-5 flex gap-3">
            <Link className="px-4 py-2 rounded-xl bg-black text-white" href="#produtos">Ver coleções</Link>
            <a className="px-4 py-2 rounded-xl border" href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP}?text=${encodeURIComponent('Quero um adesivo personalizado para minha moto')}`} target="_blank">Personalizado</a>
          </div>
        </div>
        <div className="relative aspect-[16/10]">
          <Image src="https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=1600&auto=format&fit=crop" alt="Moto" fill className="object-cover rounded-3xl"/>
        </div>
      </section>

      <h3 id="produtos" className="mt-12 text-2xl font-bold">Destaques</h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
        {PRODUCTS.map(p=> (
          <Link key={p.id} href={`/products/${p.id}`} className="bg-white rounded-2xl overflow-hidden border hover:shadow-md transition">
            <div className="relative h-44">
              <Image src={p.image} alt={p.name} fill className="object-cover"/>
            </div>
            <div className="p-4">
              <div className="text-sm text-neutral-500">{p.brand} • {p.model} • {p.finish}</div>
              <div className="font-semibold">{p.name}</div>
              <div className="mt-1 font-bold">{p.price.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}</div>
            </div>
          </Link>
        ))}
      </div>

      <footer className="mt-14 py-8 text-sm text-neutral-600 border-t">© {new Date().getFullYear()} MotoAdesivos • CNPJ 00.000.000/0001-00</footer>
    </main>
  )
}
