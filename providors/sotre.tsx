import { PizzaSize, Product } from '@/app/types'
import { create } from 'zustand'

type CartItem = {
  id: string // `${productId}-${size}`
  product: Product
  size: PizzaSize
  quantity: number
}
 type CartState = {
  items: CartItem[]
  addToCart: (input: { product: Product; size: PizzaSize; quantity?: number }) => void
  updateQuantity: (productId: number, size: PizzaSize, quantity: number) => void
  removeFromCart: (productId: number, size: PizzaSize) => void
  clear: () => void
}

const makeId = (productId: number, size: PizzaSize) => `${productId}-${size}`

export const useCart = create<CartState>((set, get) => ({
  items: [],

  addToCart: ({ product, size, quantity = 1 }) => {
    const id = makeId(product.id, size)
    const { items } = get()
    const existing = items.find(i => i.id === id)

    if (existing) {
      set({
        items: items.map(i => (i.id === id ? { ...i, quantity: i.quantity + quantity } : i)),
      })
      return
    }

    set({ items: [...items, { id, product, size, quantity }] })
  },

  updateQuantity: (productId, size, quantity) => {
    const id = makeId(productId, size)
    const { items } = get()
    if (quantity <= 0) {
      set({ items: items.filter(i => i.id !== id) })
      return
    }
    set({ items: items.map(i => (i.id === id ? { ...i, quantity } : i)) })
  },

  removeFromCart: (productId, size) => {
    const id = makeId(productId, size)
    const { items } = get()
    set({ items: items.filter(i => i.id !== id) })
  },

  clear: () => set({ items: [] }),
}))

// Selectors
export const selectItems = (s: CartState) => s.items
export const selectTotalQuantity = (s: CartState) => s.items.reduce((sum, i) => sum + i.quantity, 0)
export const selectTotalPrice = (s: CartState) => s.items.reduce((sum, i) => sum + i.quantity * i.product.price, 0)
export const selectItemByKey = (productId: number, size: PizzaSize) => (s: CartState) =>
  s.items.find(i => i.id === makeId(productId, size))