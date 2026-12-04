import { NavLink, Outlet } from "react-router-dom";

const links = [
  { name: "ადვოკატები", to: "/admin/lawyers" },
  { name: "ბლოგები", to: "/admin/blogs" },
];

function AdminLayout() {
  return (
    <div className="flex min-h-screen">
      <aside className="w-56 border-r p-4">
        <h1 className="mb-6 font-bold">Admin</h1>
        <nav className="flex flex-col gap-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? "font-bold" : "")}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>
        {/* logout button goes here later */}
      </aside>
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;