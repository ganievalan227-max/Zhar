import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';

export interface CartLine {
  key: string;
  name: string;
  note?: string;
  price: number;
  qty: number;
  img?: string;
}

export interface ToastMsg {
  id: number;
  text: string;
}

interface AddInput {
  name: string;
  price: number;
  img?: string;
  note?: string;
}

interface CartCtxType {
  lines: CartLine[];
  count: number;
  total: number;
  bump: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  add: (input: AddInput, qty?: number) => void;
  inc: (key: string) => void;
  dec: (key: string) => void;
  remove: (key: string) => void;
  clear: () => void;
  toasts: ToastMsg[];
  toast: (text: string) => void;
  dismiss: (id: number) => void;
}

const CartCtx = createContext<CartCtxType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setOpen] = useState(false);
  const [bump, setBump] = useState(0);
  const [toasts, setToasts] = useState<ToastMsg[]>([]);
  const toastId = useRef(0);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const dismiss = useCallback((id: number) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const toast = useCallback(
    (text: string) => {
      toastId.current += 1;
      const id = toastId.current;
      setToasts((t) => [...t.slice(-2), { id, text }]);
      window.setTimeout(() => dismiss(id), 2800);
    },
    [dismiss],
  );

  const add = useCallback((input: AddInput, qty = 1) => {
    const key = `${input.name}::${input.note ?? ''}::${input.price}`;
    setLines((ls) => {
      const existing = ls.find((l) => l.key === key);
      if (existing) {
        return ls.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l));
      }
      return [...ls, { key, name: input.name, note: input.note, price: input.price, img: input.img, qty }];
    });
    setBump((b) => b + 1);
  }, []);

  const inc = useCallback((key: string) => {
    setLines((ls) => ls.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l)));
  }, []);

  const dec = useCallback((key: string) => {
    setLines((ls) =>
      ls
        .map((l) => (l.key === key ? { ...l, qty: l.qty - 1 } : l))
        .filter((l) => l.qty > 0),
    );
  }, []);

  const remove = useCallback((key: string) => {
    setLines((ls) => ls.filter((l) => l.key !== key));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const { count, total } = useMemo(() => {
    let c = 0;
    let t = 0;
    for (const l of lines) {
      c += l.qty;
      t += l.qty * l.price;
    }
    return { count: c, total: t };
  }, [lines]);

  const value = useMemo<CartCtxType>(
    () => ({
      lines,
      count,
      total,
      bump,
      isOpen,
      openCart: () => setOpen(true),
      closeCart: () => setOpen(false),
      add,
      inc,
      dec,
      remove,
      clear,
      toasts,
      toast,
      dismiss,
    }),
    [lines, count, total, bump, isOpen, add, inc, dec, remove, clear, toasts, toast, dismiss],
  );

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart(): CartCtxType {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}

export const fmt = (n: number) => `${n.toLocaleString('ru-RU')} ₽`;
