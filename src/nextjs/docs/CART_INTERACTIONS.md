# Cart Page - Interaction Guide

This document details all 13 interactions on the Cart page, their state changes, and debugging tips for Chrome DevTools.

## Store Structure

```typescript
interface CartState {
  cart: {
    items: Array<{ id, name, price, quantity, options: { size?, color? } }>
    coupon: { code, discount }
    shipping: { method, address: { street, city, zip } }
  }
  ui: { isCheckoutOpen, selectedItemId }
}
```

---

## Cart Item Interactions

### 1. Increment Item Quantity (+)
- **Element**: Plus button on each cart item
- **Action**: Click the + button
- **State Change**: `cart.items[i].quantity` increases by 1
- **Action Name**: `cart/incrementQuantity`
- **Debugging Tips**:
  - Watch the items array in Redux DevTools - see which item changed
  - Set breakpoint and inspect the `itemId` parameter
  - Notice how CartSummary recalculates totals automatically

### 2. Decrement Item Quantity (-)
- **Element**: Minus button on each cart item
- **Action**: Click the - button
- **State Change**: `cart.items[i].quantity` decreases by 1 (minimum 1)
- **Action Name**: `cart/decrementQuantity`
- **Debugging Tips**:
  - Button is disabled when quantity is 1
  - Compare state before/after to see the guard condition

### 3. Remove Item (x)
- **Element**: X button in top-right of cart item
- **Action**: Click the remove button
- **State Change**: `cart.items` array filters out the item
- **Action Name**: `cart/removeItem`
- **Debugging Tips**:
  - Watch the items array length decrease
  - Good example of array mutation patterns in Zustand

### 4. Change Item Size
- **Element**: Size buttons (S/M/L/XL) in expanded item view
- **Action**: Click any size option
- **State Change**: `cart.items[i].options.size` changes to selected size
- **Action Name**: `cart/updateItemSize`
- **Debugging Tips**:
  - Only visible when item is selected/expanded
  - Not all items have size options (check the Running Shoes item)

### 5. Change Item Color
- **Element**: Color buttons in expanded item view
- **Action**: Click any color option
- **State Change**: `cart.items[i].options.color` changes to selected color
- **Action Name**: `cart/updateItemColor`

---

## Coupon Interactions

### 6. Apply Coupon Code
- **Element**: Coupon input field and Apply button
- **Action**: Enter a valid code (SAVE10, SAVE20, HALF) and click Apply
- **State Change**: `cart.coupon.code` and `cart.coupon.discount` update
- **Action Name**: `cart/applyCoupon`
- **Debugging Tips**:
  - Has simulated async delay (500ms) - watch `isApplyingCoupon` local state
  - Invalid codes set local `error` state, not Zustand state
  - Compare local state vs global state behavior

### 7. Remove Coupon
- **Element**: Remove button on applied coupon banner
- **Action**: Click Remove
- **State Change**: `cart.coupon` resets to `{ code: null, discount: 0 }`
- **Action Name**: `cart/removeCoupon`

---

## Shipping Interactions

### 8. Select Shipping Method
- **Element**: Radio buttons (Standard/Express/Overnight)
- **Action**: Click any shipping option
- **State Change**: `cart.shipping.method` changes to selected method
- **Action Name**: `cart/setShippingMethod`
- **Debugging Tips**:
  - Watch how CartSummary recalculates shipping cost
  - Each method has different price - verify in state

### 9. Edit Street Address
- **Element**: Street input field (click Edit first)
- **Action**: Type in the input
- **State Change**: `cart.shipping.address.street` updates
- **Action Name**: `cart/setStreet`
- **Debugging Tips**:
  - Requires `editingAddress` local state to be true
  - Track local state vs global state changes

### 10. Edit City
- **Element**: City input field
- **Action**: Type in the input
- **State Change**: `cart.shipping.address.city` updates
- **Action Name**: `cart/setCity`

### 11. Edit Zip Code
- **Element**: ZIP input field
- **Action**: Type in the input
- **State Change**: `cart.shipping.address.zip` updates
- **Action Name**: `cart/setZip`

---

## UI Interactions

### 12. Click Item to Select/Expand
- **Element**: Any cart item card
- **Action**: Click on the item
- **State Change**: `ui.selectedItemId` changes to item id (or null if already selected)
- **Action Name**: `cart/selectItem`
- **Debugging Tips**:
  - Toggle behavior - clicking selected item deselects it
  - Expanded view shows color/size options

### 13. Toggle Checkout Modal
- **Element**: "Proceed to Checkout" button
- **Action**: Click the button
- **State Change**: `ui.isCheckoutOpen` toggles between true/false
- **Action Name**: `cart/toggleCheckout`
- **Debugging Tips**:
  - Button disabled when cart is empty
  - Demo only shows placeholder checkout panel

---

## Local State Examples

| State | Component | Purpose |
|-------|-----------|---------|
| `couponInputValue` | CouponInput | Controlled input before applying |
| `isApplyingCoupon` | CouponInput | Loading state during async apply |
| `error` | CouponInput | Invalid coupon error message |
| `editingAddress` | ShippingSelector | Toggles address edit mode |

---

## Computed Values

The CartSummary component derives these values from state:

```typescript
const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
const shippingCost = shippingPrices[shippingMethod];
const discountAmount = coupon.discount > 0 ? (subtotal * coupon.discount) / 100 : 0;
const total = subtotal - discountAmount + shippingCost;
```

---

## DevTools Exercises

1. **Array Debugging**: Add/remove items and watch the `cart.items` array change
2. **Nested State**: Edit shipping address fields and observe nested state updates
3. **Computed Values**: Change quantity/coupon and verify total recalculates correctly
4. **Action Replay**: Use Redux DevTools to replay a sequence of cart actions
5. **State Comparison**: Compare local `couponInputValue` with global `cart.coupon.code`
