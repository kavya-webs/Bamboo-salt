"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { PackSize, SaltForm } from "@/lib/products";

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  roastLevel: 3 | 6 | 9 | 12;
  form: SaltForm;
  size: PackSize;
  unitPrice: number;
  quantity: number;
  image: string;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  totalCount: number;
  subtotal: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "key" | "quantity">, qty?: number) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

const CART_STORAGE_KEY = "bam_cart_v1";
const CART_CHANGE_EVENT = "bam-cart-change";
const EMPTY_CART: CartItem[] = [];

let cachedRaw: string | null = "__init__";
let cachedParsed: CartItem[] = EMPTY_CART;

function readCartSnapshot(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_CART;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed) ? parsed : EMPTY_CART;
    return cachedParsed;
  } catch {
    return EMPTY_CART;
  }
}

function getServerCartSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function subscribeCart(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CART_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CART_CHANGE_EVENT, callback);
  };
}

function writeCart(nextItems: CartItem[]) {
  try {
    const raw = JSON.stringify(nextItems);
    cachedRaw = raw;
    cachedParsed = nextItems;
    localStorage.setItem(CART_STORAGE_KEY, raw);
  } catch {
    // Ignore storage restrictions
  }
  window.dispatchEvent(new Event(CART_CHANGE_EVENT));
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeCart,
    readCartSnapshot,
    getServerCartSnapshot
  );
  const [isOpen, setIsOpen] = useState(false);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const addItem = useCallback(
    (item: Omit<CartItem, "key" | "quantity">, qty = 1) => {
      const key = `${item.productId}-${item.form}-${item.size}`;
      const current = readCartSnapshot();
      const existing = current.find((entry) => entry.key === key);
      const next = existing
        ? current.map((entry) =>
            entry.key === key
              ? { ...entry, quantity: entry.quantity + qty }
              : entry
          )
        : [...current, { ...item, key, quantity: qty }];
      writeCart(next);
      setIsOpen(true);
    },
    []
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    const current = readCartSnapshot();
    const next = current
      .map((entry) =>
        entry.key === key
          ? { ...entry, quantity: entry.quantity + delta }
          : entry
      )
      .filter((entry) => entry.quantity > 0);
    writeCart(next);
  }, []);

  const removeItem = useCallback((key: string) => {
    const current = readCartSnapshot();
    writeCart(current.filter((entry) => entry.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    writeCart([]);
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );
    return {
      items,
      isOpen,
      totalCount,
      subtotal,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    };
  }, [
    items,
    isOpen,
    openCart,
    closeCart,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
