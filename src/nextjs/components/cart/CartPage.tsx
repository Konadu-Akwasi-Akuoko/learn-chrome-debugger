'use client';

import Link from 'next/link';
import { CartItemList } from './CartItemList';
import { CartSummary } from './CartSummary';
import { CouponInput } from './CouponInput';
import { ShippingSelector } from './ShippingSelector';

export function CartPage() {
  return (
    <div className="min-h-screen bg-zinc-100 dark:bg-zinc-950">
      <header className="border-b border-zinc-200 bg-white px-6 py-4 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
              Shopping Cart
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Review and manage your items
            </p>
          </div>
          <Link
            href="/"
            className="rounded-lg bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          >
            Back to Home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <CartItemList />
          </div>

          <div className="space-y-4">
            <CartSummary />
            <CouponInput />
            <ShippingSelector />
          </div>
        </div>
      </main>
    </div>
  );
}
