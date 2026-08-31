"use client";

import { useState } from "react";
import ProductForm from "./ProductForm";
import { useAdminProducts } from "@/components/admin/AdminProductsContext";

export default function CreateNewProduct() {
  const { addProduct } = useAdminProducts();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="product-form-trigger"
        onClick={() => setOpen(true)}
      >
        <i className="fa fa-plus"></i> Create New Product
      </button>

      {open && (
        <div className="admin-modal-overlay" onClick={() => setOpen(false)}>
          <div
            className="admin-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-modal-title"
          >
            <div className="admin-modal-header">
              <h3 id="create-modal-title">Create New Product</h3>
              <button
                type="button"
                className="admin-modal-close"
                onClick={() => setOpen(false)}
              >
                <i className="fa fa-times"></i>
              </button>
            </div>
            <ProductForm
              mode="create"
              onSubmit={(product) => {
                addProduct(product);
                setOpen(false);
              }}
              submitLabel="Add Product"
            />
          </div>
        </div>
      )}
    </>
  );
}
