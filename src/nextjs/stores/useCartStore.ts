import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { CartStore, ShippingMethod } from '@/types/cart';

const initialState = {
  cart: {
    items: [
      {
        id: 'item-1',
        name: 'Wireless Headphones',
        price: 149.99,
        quantity: 1,
        options: { color: 'black' },
      },
      {
        id: 'item-2',
        name: 'Running Shoes',
        price: 89.99,
        quantity: 2,
        options: { size: '10', color: 'blue' },
      },
      {
        id: 'item-3',
        name: 'Backpack',
        price: 59.99,
        quantity: 1,
        options: { color: 'gray' },
      },
    ],
    coupon: {
      code: null,
      discount: 0,
    },
    shipping: {
      method: 'standard' as ShippingMethod,
      address: {
        street: '123 Main St',
        city: 'New York',
        zip: '10001',
      },
    },
  },
  ui: {
    isCheckoutOpen: false,
    selectedItemId: null,
  },
};

export const useCartStore = create<CartStore>()(
  devtools(
    (set) => ({
      ...initialState,

      incrementQuantity: (itemId) =>
        set(
          (state) =>{ 
            debugger;
            return ({
            cart: {
              ...state.cart,
              items: state.cart.items.map((item) =>
                item.id === itemId
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            },
          })},
          false,
          'cart/incrementQuantity'
        ),

      decrementQuantity: (itemId) =>
        set(
          (state) => ({
            cart: {
              ...state.cart,
              items: state.cart.items.map((item) =>
                item.id === itemId && item.quantity > 1
                  ? { ...item, quantity: item.quantity - 1 }
                  : item
              ),
            },
          }),
          false,
          'cart/decrementQuantity'
        ),

      removeItem: (itemId) =>
        set(
          (state) => ({
            cart: {
              ...state.cart,
              items: state.cart.items.filter((item) => item.id !== itemId),
            },
          }),
          false,
          'cart/removeItem'
        ),

      updateItemSize: (itemId, size) =>
        set(
          (state) => ({
            cart: {
              ...state.cart,
              items: state.cart.items.map((item) =>
                item.id === itemId
                  ? { ...item, options: { ...item.options, size } }
                  : item
              ),
            },
          }),
          false,
          'cart/updateItemSize'
        ),

      updateItemColor: (itemId, color) =>
        set(
          (state) => ({
            cart: {
              ...state.cart,
              items: state.cart.items.map((item) =>
                item.id === itemId
                  ? { ...item, options: { ...item.options, color } }
                  : item
              ),
            },
          }),
          false,
          'cart/updateItemColor'
        ),

      applyCoupon: (code, discount) =>
        set(
          (state) => ({
            cart: {
              ...state.cart,
              coupon: { code, discount },
            },
          }),
          false,
          'cart/applyCoupon'
        ),

      removeCoupon: () =>
        set(
          (state) => ({
            cart: {
              ...state.cart,
              coupon: { code: null, discount: 0 },
            },
          }),
          false,
          'cart/removeCoupon'
        ),

      setShippingMethod: (method) =>
        set(
          (state) => ({
            cart: {
              ...state.cart,
              shipping: { ...state.cart.shipping, method },
            },
          }),
          false,
          'cart/setShippingMethod'
        ),

      setStreet: (street) =>
        set(
          (state) => ({
            cart: {
              ...state.cart,
              shipping: {
                ...state.cart.shipping,
                address: { ...state.cart.shipping.address, street },
              },
            },
          }),
          false,
          'cart/setStreet'
        ),

      setCity: (city) =>
        set(
          (state) => ({
            cart: {
              ...state.cart,
              shipping: {
                ...state.cart.shipping,
                address: { ...state.cart.shipping.address, city },
              },
            },
          }),
          false,
          'cart/setCity'
        ),

      setZip: (zip) =>
        set(
          (state) => ({
            cart: {
              ...state.cart,
              shipping: {
                ...state.cart.shipping,
                address: { ...state.cart.shipping.address, zip },
              },
            },
          }),
          false,
          'cart/setZip'
        ),

      selectItem: (selectedItemId) =>
        set({ ui: { ...initialState.ui, selectedItemId } }, false, 'cart/selectItem'),

      toggleCheckout: () =>
        set(
          (state) => ({
            ui: { ...state.ui, isCheckoutOpen: !state.ui.isCheckoutOpen },
          }),
          false,
          'cart/toggleCheckout'
        ),
    }),
    { name: 'CartStore' }
  )
);
