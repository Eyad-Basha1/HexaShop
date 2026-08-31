"use client";

import { useState } from "react";
import ProductForm from "./ProductForm";
import { useAdminProducts } from "@/components/admin/AdminProductsContext";
import type { Product } from "@/data/products";

export default function ProductsTable() {
  const { products, updateProduct, deleteProduct } = useAdminProducts();
  const [editingId, setEditingId] = useState<string | null>(null);

  const editingProduct = editingId
    ? products.find((p) => p.id === editingId)
    : undefined;

  return (
    <div className="products-table-wrap">
      {products.length === 0 && !editingProduct ? (
        <div className="cart-empty">
          <i className="fa fa-cube"></i>
          <h4>No products found</h4>
          <p>Add your first product using the form above.</p>
        </div>
      ) : (
        <table className="products-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>ID</th>
              <th>Name</th>
              <th>Price</th>
              <th>Category</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className={editingId === product.id ? "editing" : ""}>
                {editingId === product.id ? (
                  <td colSpan={7} className="product-edit-cell">
                    <ProductForm
                      mode="edit"
                      initialValues={product}
                      onSubmit={(updated) => {
                        updateProduct(updated);
                        setEditingId(null);
                      }}
                      submitLabel="Save Changes"
                      onCancel={() => setEditingId(null)}
                    />
                  </td>
                ) : (
                  <>
                    <td>
                      <img
                        className="product-table-image"
                        src={product.image}
                        alt={product.name}
                      />
                    </td>
                    <td>{product.id}</td>
                    <td>{product.name}</td>
                    <td>${product.price.toFixed(2)}</td>
                    <td>{product.category}</td>
                    <td className="product-table-desc">{product.description}</td>
                    <td>
                      <div className="product-actions">
                        <button
                          className="product-action edit"
                          onClick={() => setEditingId(product.id)}
                        >
                          <i className="fa fa-pencil"></i> Edit
                        </button>
                        <button
                          className="product-action delete"
                          onClick={() => deleteProduct(product.id)}
                        >
                          <i className="fa fa-trash-o"></i> Delete
                        </button>
                      </div>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
