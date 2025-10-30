import { create } from 'zustand'
import type { Product } from './products'

export type CartItem = { product: Product, qty: number }

type CartState = {
  items: CartItem[]
  add: (p: Product, qty?: number) => void
  sub: (id: string) => void
  remove: (id: string) => void
  clear: () => void
}

const persisted = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('cart')||'[]') : []

export const useCart = create<CartState>((set, get) => ({
  items: persisted,
  add: (p, q=1) => set(() => {
    const exists = get().items.find(i => i.product.id === p.id)
    const items = exists ? get().items.map(i => i.product.id===p.id? {...i, qty:i.qty+q}:i) : [...get().items, {product:p, qty:q}]
    if (typeof window !== 'undefined') localStorage.setItem('cart', JSON.stringify(items))
    return { items }
  }),
  sub: (id) => set(() => {
    const items = get().items.map(i => i.product.id===id? {...i, qty:i.qty-1}:i).filter(i=>i.qty>0)
    if (typeof window !== 'undefined') localStorage.setItem('cart', JSON.stringify(items))
    return { items }
  }),
  remove: (id) => set(() => {
    const items = get().items.filter(i=>i.product.id!==id)
    if (typeof window !== 'undefined') localStorage.setItem('cart', JSON.stringify(items))
    return { items }
  }),
  clear: () => set(() => { if (typeof window !== 'undefined') localStorage.setItem('cart','[]'); return { items: [] } })
}))

export const cartSubtotal = (items: CartItem[]) => items.reduce((s,i)=> s + i.product.price * i.qty, 0)
