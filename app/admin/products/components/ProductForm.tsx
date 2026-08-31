"use client";

import { useState } from "react";
import type { Category, Product } from "@/data/products";

const CATEGORIES: Category[] = ["men", "women", "kids"];

type ProductFormProps = {
  mode: "create" | "edit";
  initialValues?: Product;
  onSubmit: (product: Product) => void;
  submitLabel: string;
  onCancel?: () => void;
};

export default function ProductForm({
  mode,
  initialValues,
  onSubmit,
  submitLabel,
  onCancel,
}: ProductFormProps) {
  const [id, setId] = useState(initialValues?.id ?? "");
  const [name, setName] = useState(initialValues?.name ?? "");
  const [price, setPrice] = useState(
    initialValues ? String(initialValues.price) : ""
  );
  const [category, setCategory] = useState<Category>(
    initialValues?.category ?? "men"
  );
  const [image, setImage] = useState(initialValues?.image ?? "");
  const [description, setDescription] = useState(
    initialValues?.description ?? ""
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!id.trim() || !name.trim() || !price || !image.trim()) return;

    onSubmit({
      id: id.trim(),
      name: name.trim(),
      price: parseFloat(price),
      category,
      image: image.trim(),
      description: description.trim(),
    });

    if (mode === "create") {
      setId("");
      setName("");
      setPrice("");
      setCategory("men");
      setImage("");
      setDescription("");
    }
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor={`${mode}-id`}>ID</label>
          <input
            type="text"
            id={`${mode}-id`}
            value={id}
            onChange={(e) => setId(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor={`${mode}-name`}>Name</label>
          <input
            type="text"
            id={`${mode}-name`}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor={`${mode}-price`}>Price ($)</label>
          <input
            type="number"
            id={`${mode}-price`}
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            min="0"
            step="0.01"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor={`${mode}-category`}>Category</label>
          <select
            id={`${mode}-category`}
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            required
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor={`${mode}-image`}>Image URL</label>
        <input
          type="text"
          id={`${mode}-image`}
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="/assets/images/men-01.jpg"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor={`${mode}-description`}>Description</label>
        <textarea
          id={`${mode}-description`}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />
      </div>

      <div className="product-form-actions">
        <button type="submit" className="checkout-submit">
          {submitLabel}
        </button>
        {onCancel && (
          <button type="button" className="product-cancel" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
