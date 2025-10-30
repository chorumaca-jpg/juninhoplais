import { PRODUCTS } from '@/lib/products'
export default function sitemap(){
  const base = process.env.SITE_URL || 'http://localhost:3000'
  return [
    { url: base, lastModified: new Date() },
    ...PRODUCTS.map(p => ({ url: `${base}/products/${p.id}`, lastModified: new Date() }))
  ]
}
