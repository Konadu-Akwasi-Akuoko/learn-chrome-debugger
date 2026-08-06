'use client';

import { useCartStore } from '@/stores/useCartStore';

const shippingPrices = {
  standard: 5.99,
  express: 12.99,
  overnight: 24.99,
};

export function CartSummary() {
  const items = useCartStore((state) => state.cart.items);
  const coupon = useCartStore((state) => state.cart.coupon);
  const shippingMethod = useCartStore((state) => state.cart.shipping.method);
  const isCheckoutOpen = useCartStore((state) => state.ui.isCheckoutOpen);
  const toggleCheckout = useCartStore((state) => state.toggleCheckout);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingCost = shippingPrices[shippingMethod];
  const discountAmount = coupon.discount > 0 ? (subtotal * coupon.discount) / 100 : 0;
  const total = subtotal - discountAmount + shippingCost;

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <h3 className="mb-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        Order Summary
      </h3>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-zinc-600 dark:text-zinc-400">Subtotal</span>
          <span className="text-zinc-900 dark:text-zinc-100">
            ${subtotal.toFixed(2)}
          </span>
        </div>

        {coupon.discount > 0 && (
          <div className="flex justify-between text-green-600 dark:text-green-400">
            <span>Discount ({coupon.discount}%)</span>
            <span>-${discountAmount.toFixed(2)}</span>
          </div>
        )}

        <div className="flex justify-between">
          <span className="text-zinc-600 dark:text-zinc-400">Shipping</span>
          <span className="text-zinc-900 dark:text-zinc-100">
            ${shippingCost.toFixed(2)}
          </span>
        </div>

        <div className="border-t border-zinc-200 pt-2 dark:border-zinc-700">
          <div className="flex justify-between font-semibold">
            <span className="text-zinc-900 dark:text-zinc-100">Total</span>
            <span className="text-zinc-900 dark:text-zinc-100">
              ${total.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <button
        onClick={toggleCheckout}
        disabled={items.length === 0}
        className="mt-4 w-full rounded-lg bg-zinc-900 py-3 text-sm font-medium text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        {isCheckoutOpen ? 'Close Checkout' : 'Proceed to Checkout'}
      </button>

      {isCheckoutOpen && (
        <div className="mt-4 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-800">
          <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
            Checkout modal is open (demo only)
          </p>
          <p className="mt-1 text-center text-xs text-zinc-500 dark:text-zinc-500">
            In a real app, this would be a full checkout flow
          </p>
        </div>
      )}
    </div>
  );
}
