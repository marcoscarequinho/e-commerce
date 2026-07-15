"use client";

import { useEffect } from "react";
import { useStore } from "@/lib/store";

export function ClearCartOnSuccess() {
  const clearCart = useStore((state) => state.clearCart);

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return null;
}
