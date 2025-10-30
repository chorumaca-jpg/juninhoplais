export type Product = {
  id: string; name: string; brand: string; model: string; category: string; finish: string; color: string; rating: number; price: number; oldPrice?: number; image: string; tags?: string[];
}

export const PRODUCTS: Product[] = [
  { id:'p1', name:'Kit Lateral Racing CB 300', brand:'Honda', model:'CB 300F', category:'Kit Lateral', finish:'Fosco', color:'Vermelho/Preto', rating:4.9, price:149.9, oldPrice:189.9, image:'https://images.unsplash.com/photo-1541446654331-cf9c5d7a4780?q=80&w=1600&auto=format&fit=crop', tags:['Best-seller','Resistente a UV'] },
  { id:'p2', name:'Roda Refletiva R3', brand:'Yamaha', model:'R3', category:'Roda', finish:'Refletivo', color:'Amarelo néon', rating:4.7, price:79.9, image:'https://images.unsplash.com/photo-1533135091724-62cc5402aa20?q=80&w=1600&auto=format&fit=crop', tags:['Alta visibilidade'] },
  { id:'p3', name:'Tanque Carbon XJ6', brand:'Yamaha', model:'XJ6', category:'Tanque', finish:'Fibra de Carbono', color:'Carbono', rating:4.8, price:119.9, oldPrice:139.9, image:'https://images.unsplash.com/photo-1519861155730-7200b1b49426?q=80&w=1600&auto=format&fit=crop' },
  { id:'p7', name:'Kit Lateral BMW S1000R', brand:'BMW', model:'S1000R', category:'Kit Lateral', finish:'Fosco', color:'Tricolor', rating:4.9, price:199.9, image:'https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=1600&auto=format&fit=crop', tags:['Premium'] }
]

export const getProduct = (id: string) => PRODUCTS.find(p => p.id === id);
