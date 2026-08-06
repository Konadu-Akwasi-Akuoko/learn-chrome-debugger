'use client';

import { useCartStore } from '@/stores/useCartStore';
import { CartItem } from './CartItem';

export function CartItemList() {
  const items = useCartStore((state) => state.cart.items);

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-zinc-300 py-12 dark:border-zinc-700">
        <div className="text-4xl">🛒</div>
        <p className="mt-3 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          Your cart is empty
        </p>
        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-500">
          Add some items to get started
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Cart Items
        </h2>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">
          {items.length} item{items.length !== 1 ? 's' : ''}
        </span>
      </div>
      <div className="space-y-3">
        {items.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
