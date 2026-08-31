import type { Metadata } from "next";
import { AdminProductsProvider } from "@/components/admin/AdminProductsContext";
import CreateNewProduct from "./components/CreateNewProduct";
import ProductsTable from "./components/ProductsTable";

export const metadata: Metadata = {
  title: "Hexashop - Manage Products",
};

export default function AdminProductsPage() {
  return (
    <AdminProductsProvider>
      <div className="admin-page-heading">
        <div>
          <h2>Products</h2>
          <span>Create, edit, and delete your store products.</span>
        </div>
        <CreateNewProduct />
      </div>

      <div className="admin-section">
        <h3>All Products</h3>
        <ProductsTable />
      </div>
    </AdminProductsProvider>
  );
}
