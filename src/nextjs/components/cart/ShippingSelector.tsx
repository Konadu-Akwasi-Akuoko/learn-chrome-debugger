'use client';

import { useState } from 'react';
import { useCartStore } from '@/stores/useCartStore';
import type { ShippingMethod } from '@/types/cart';

const shippingOptions: { method: ShippingMethod; label: string; price: number; days: string }[] = [
  { method: 'standard', label: 'Standard Shipping', price: 5.99, days: '5-7 business days' },
  { method: 'express', label: 'Express Shipping', price: 12.99, days: '2-3 business days' },
  { method: 'overnight', label: 'Overnight Shipping', price: 24.99, days: 'Next business day' },
];

export function ShippingSelector() {
  const shipping = useCartStore((state) => state.cart.shipping);
  const setShippingMethod = useCartStore((state) => state.setShippingMethod);
  const setStreet = useCartStore((state) => state.setStreet);
  const setCity = useCartStore((state) => state.setCity);
  const setZip = useCartStore((state) => state.setZip);

  const [editingAddress, setEditingAddress] = useState(false);

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <h3 className="mb-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        Shipping
      </h3>

      <div className="space-y-4">
        <div>
          <label className="mb-2 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
            Shipping Method
          </label>
          <div className="space-y-2">
            {shippingOptions.map((option) => (
              <label
                key={option.method}
                className={`flex cursor-pointer items-center justify-between rounded-lg border p-3 transition-colors ${
                  shipping.method === option.method
                    ? 'border-zinc-900 bg-zinc-50 dark:border-zinc-100 dark:bg-zinc-800'
                    : 'border-zinc-200 hover:border-zinc-300 dark:border-zinc-700 dark:hover:border-zinc-600'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="shipping"
                    value={option.method}
                    checked={shipping.method === option.method}
                    onChange={() => setShippingMethod(option.method)}
                    className="h-4 w-4 border-zinc-300 text-zinc-900 focus:ring-zinc-500"
                  />
                  <div>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {option.label}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {option.days}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  ${option.price.toFixed(2)}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
              Delivery Address
            </label>
            <button
              onClick={() => setEditingAddress(!editingAddress)}
              className="text-xs font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
            >
              {editingAddress ? 'Done' : 'Edit'}
            </button>
          </div>

          {editingAddress ? (
            <div className="space-y-2">
              <input
                type="text"
                value={shipping.address.street}
                onChange={(e) => setStreet(e.target.value)}
                placeholder="Street address"
                className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-zinc-500 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder-zinc-500"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  value={shipping.address.city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                  className="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-zinc-500 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder-zinc-500"
                />
                <input
                  type="text"
                  value={shipping.address.zip}
                  onChange={(e) => setZip(e.target.value)}
                  placeholder="ZIP"
                  className="w-24 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-zinc-500 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder-zinc-500"
                />
              </div>
            </div>
          ) : (
            <div className="rounded-lg bg-zinc-50 p-3 text-sm text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
              <p>{shipping.address.street}</p>
              <p>
                {shipping.address.city}, {shipping.address.zip}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
