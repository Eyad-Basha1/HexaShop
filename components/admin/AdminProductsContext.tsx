"use client";

import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import { products as seedProducts } from "@/data/products";
import type { Product } from "@/data/products";

type AdminProductsContextValue = {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
};

const AdminProductsContext = createContext<AdminProductsContextValue | null>(
  null
);

export function AdminProductsProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(seedProducts);

  const addProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
  };

  const updateProduct = (product: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === product.id ? product : p))
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <AdminProductsContext.Provider
      value={{ products, addProduct, updateProduct, deleteProduct }}
    >
      {children}
    </AdminProductsContext.Provider>
  );
}

export function useAdminProducts() {
  const ctx = useContext(AdminProductsContext);
  if (!ctx) {
    throw new Error(
      "useAdminProducts must be used within an AdminProductsProvider"
    );
  }
  return ctx;
}
