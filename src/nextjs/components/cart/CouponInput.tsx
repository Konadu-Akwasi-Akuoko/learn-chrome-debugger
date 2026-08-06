'use client';

import { useState } from 'react';
import { useCartStore } from '@/stores/useCartStore';

const validCoupons: Record<string, number> = {
  SAVE10: 10,
  SAVE20: 20,
  HALF: 50,
};

export function CouponInput() {
  const coupon = useCartStore((state) => state.cart.coupon);
  const applyCoupon = useCartStore((state) => state.applyCoupon);
  const removeCoupon = useCartStore((state) => state.removeCoupon);

  const [couponInputValue, setCouponInputValue] = useState('');
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleApplyCoupon = async () => {
    setError(null);
    setIsApplyingCoupon(true);

    await new Promise((resolve) => setTimeout(resolve, 500));

    const discount = validCoupons[couponInputValue.toUpperCase()];
    if (discount) {
      applyCoupon(couponInputValue.toUpperCase(), discount);
      setCouponInputValue('');
    } else {
      setError('Invalid coupon code');
    }

    setIsApplyingCoupon(false);
  };

  const handleRemoveCoupon = () => {
    removeCoupon();
    setError(null);
  };

  if (coupon.code) {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-900 dark:bg-green-950">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-green-800 dark:text-green-200">
              Coupon Applied
            </p>
            <p className="text-xs text-green-600 dark:text-green-400">
              {coupon.code} - {coupon.discount}% off
            </p>
          </div>
          <button
            onClick={handleRemoveCoupon}
            className="rounded px-3 py-1.5 text-xs font-medium text-green-700 hover:bg-green-100 dark:text-green-300 dark:hover:bg-green-900"
          >
            Remove
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
        Coupon Code
      </label>
      <div className="flex gap-2">
        <input
          type="text"
          value={couponInputValue}
          onChange={(e) => {
            setCouponInputValue(e.target.value);
            setError(null);
          }}
          placeholder="Enter code"
          className="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-zinc-500 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder-zinc-500"
        />
        <button
          onClick={handleApplyCoupon}
          disabled={!couponInputValue.trim() || isApplyingCoupon}
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {isApplyingCoupon ? '...' : 'Apply'}
        </button>
      </div>
      {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
      <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
        Try: SAVE10, SAVE20, or HALF
      </p>
    </div>
  );
}
