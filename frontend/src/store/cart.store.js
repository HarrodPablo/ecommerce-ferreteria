import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isDrawerOpen: false,

      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),
      toggleDrawer: () => set((state) => ({ isDrawerOpen: !state.isDrawerOpen })),

      addItem: (item) => {
        const items = get().items;
        const addedQty = Math.max(1, Number(item.quantity) || 1);
        const existing = items.find((i) => i.sku === item.sku);

        if (existing) {
          set({
            items: items.map((i) =>
              i.sku === item.sku ? { ...i, quantity: i.quantity + addedQty } : i
            ),
          });
        } else {
          set({
            items: [
              ...items,
              {
                sku: item.sku,
                productId: item.productId,
                slug: item.slug,
                productName: item.productName,
                measure: item.measure,
                brand: item.brand,
                category: item.category,
                image: item.image,
                quantity: addedQty,
              },
            ],
          });
        }
      },

      removeItem: (sku) =>
        set({
          items: get().items.filter((i) => i.sku !== sku),
        }),

      updateQuantity: (sku, quantity) => {
        const parsed = Number(quantity);
        if (Number.isNaN(parsed) || parsed <= 0) {
          set({ items: get().items.filter((i) => i.sku !== sku) });
          return;
        }
        set({
          items: get().items.map((i) =>
            i.sku === sku ? { ...i, quantity: Math.min(9999, parsed) } : i
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      getTotalUnits: () =>
        get().items.reduce((acc, item) => acc + item.quantity, 0),

      getUniqueSkuCount: () => get().items.length,
    }),
    {
      name: 'ferreteria-lista-pedido',
      partialize: (state) => ({ items: state.items }),
    }
  )
);

export default useCartStore;
