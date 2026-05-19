import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set(state => ({ isOpen: !state.isOpen })),

      addItem: (product, variant) => {
        const { items } = get()
        const existingIndex = items.findIndex(i => i.variantId === variant.id)

        if (existingIndex > -1) {
          const updated = [...items]
          updated[existingIndex] = { ...updated[existingIndex], quantity: updated[existingIndex].quantity + 1 }
          set({ items: updated, isOpen: true })
        } else {
          set({
            items: [...items, {
              id: `${product.id}-${variant.id}`,
              variantId: variant.id,
              productId: product.id,
              title: product.title,
              size: variant.title,
              price: parseFloat(variant.price.amount),
              currency: variant.price.currencyCode,
              image: product.featuredImage?.url || null,
              quantity: 1,
            }],
            isOpen: true,
          })
        }
      },

      removeItem: (variantId) => {
        set(state => ({ items: state.items.filter(i => i.variantId !== variantId) }))
      },

      updateQuantity: (variantId, quantity) => {
        if (quantity < 1) {
          get().removeItem(variantId)
          return
        }
        set(state => ({
          items: state.items.map(i => i.variantId === variantId ? { ...i, quantity } : i)
        }))
      },

      clearCart: () => set({ items: [] }),

      get total() {
        return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0)
      },

      get itemCount() {
        return get().items.reduce((sum, item) => sum + item.quantity, 0)
      },
    }),
    { name: 'arss-cart', version: 1 }
  )
)

export default useCartStore
