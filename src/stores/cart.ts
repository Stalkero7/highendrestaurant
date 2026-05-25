import { persistentAtom } from '@nanostores/persistent';

export type CartItem = {
  id: string;
  title: string;
  price: number;
  quantity: number;
  image?: string;
};

export type CartState = Record<string, CartItem>;

// Use a unique key and simple JSON serialization
export const cartItems = persistentAtom<CartState>('restaurant_cart_v3', {}, {
  encode: (value) => JSON.stringify(value),
  decode: (value) => {
    try {
      return JSON.parse(value);
    } catch (e) {
      return {};
    }
  }
});

export function addItem(item: Omit<CartItem, 'quantity'>) {
  console.log("Adding item to cart:", item);
  if (!item || !item.id) return;

  const existing = cartItems.get() || {};
  const newItems = { ...existing };
  
  if (newItems[item.id]) {
    newItems[item.id] = {
      ...newItems[item.id],
      quantity: (newItems[item.id].quantity || 0) + 1,
    };
  } else {
    newItems[item.id] = {
      ...item,
      quantity: 1,
    };
  }
  
  console.log("New cart state:", newItems);
  cartItems.set(newItems);
}

export function removeItem(id: string) {
  console.log("Removing item from cart:", id);
  if (!id) return;
  
  const existing = cartItems.get() || {};
  const newItems = { ...existing };
  
  if (newItems[id]) {
    if (newItems[id].quantity > 1) {
      newItems[id] = {
        ...newItems[id],
        quantity: newItems[id].quantity - 1,
      };
    } else {
      delete newItems[id];
    }
    console.log("New cart state after removal:", newItems);
    cartItems.set(newItems);
  }
}

export function clearCart() {
  cartItems.set({});
}
