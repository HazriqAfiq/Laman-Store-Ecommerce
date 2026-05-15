import { create } from 'zustand';
import api from '../services/api';

const useCartStore = create((set, get) => ({
  items: [],
  isOpen: false,
  loading: false,

  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
  
  fetchCart: async () => {
    set({ loading: true });
    try {
      const response = await api.get('/cart');
      set({ items: response.data.items || [] });
    } catch (error) {
      console.error('Failed to fetch cart', error);
    } finally {
      set({ loading: false });
    }
  },

  addItem: async (variantId, quantity = 1) => {
    try {
      await api.post('/cart/add', { product_variant_id: variantId, quantity });
      get().fetchCart();
      set({ isOpen: true });
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to add item');
    }
  },

  updateQuantity: async (itemId, quantity) => {
    try {
      await api.put(`/cart/${itemId}`, { quantity });
      get().fetchCart();
    } catch (error) {
      console.error('Failed to update quantity', error);
    }
  },

  removeItem: async (itemId) => {
    try {
      await api.delete(`/cart/${itemId}`);
      get().fetchCart();
    } catch (error) {
      console.error('Failed to remove item', error);
    }
  },

  clearCart: async () => {
    try {
      await api.delete('/cart');
      set({ items: [] });
    } catch (error) {
      console.error('Failed to clear cart', error);
    }
  }
}));

export default useCartStore;
