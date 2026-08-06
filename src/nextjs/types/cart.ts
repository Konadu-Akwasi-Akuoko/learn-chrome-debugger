export type ShippingMethod = 'standard' | 'express' | 'overnight';

export interface CartItemOptions {
  size?: string;
  color?: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  options: CartItemOptions;
}

export interface Coupon {
  code: string | null;
  discount: number;
}

export interface ShippingAddress {
  street: string;
  city: string;
  zip: string;
}

export interface Shipping {
  method: ShippingMethod;
  address: ShippingAddress;
}

export interface Cart {
  items: CartItem[];
  coupon: Coupon;
  shipping: Shipping;
}

export interface CartUI {
  isCheckoutOpen: boolean;
  selectedItemId: string | null;
}

export interface CartState {
  cart: Cart;
  ui: CartUI;
}

export interface CartActions {
  incrementQuantity: (itemId: string) => void;
  decrementQuantity: (itemId: string) => void;
  removeItem: (itemId: string) => void;
  updateItemSize: (itemId: string, size: string) => void;
  updateItemColor: (itemId: string, color: string) => void;
  applyCoupon: (code: string, discount: number) => void;
  removeCoupon: () => void;
  setShippingMethod: (method: ShippingMethod) => void;
  setStreet: (street: string) => void;
  setCity: (city: string) => void;
  setZip: (zip: string) => void;
  selectItem: (itemId: string | null) => void;
  toggleCheckout: () => void;
}

export type CartStore = CartState & CartActions;
