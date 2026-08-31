import AdminAside from "./components/AdminAside";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="admin-layout">
      <AdminAside />
      <main className="admin-content">{children}</main>
    </div>
  );
}
