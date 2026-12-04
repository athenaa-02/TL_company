import { Link } from "react-router-dom";
import { supabase } from "../../../lib/supabaseClient";
import useFetch from "../../../hooks/useFetch";
import { removeByUrls } from "../../../utils/storage";

function AdminBlogs() {
  const { data: blogs, setData: setBlogs, loading, error } = useFetch("blogs");

  async function handleDelete(blog) {
    if (!window.confirm(`Delete "${blog.title}"?`)) return;

    // 1. delete the row from the table
    const { error } = await supabase.from("blogs").delete().eq("id", blog.id);
    if (error) return alert(error.message);

    // 2. delete the cover image and the additional images from Storage
    await removeByUrls("blogs", [blog.cover_image, ...(blog.additional_images ?? [])]);

    // 3. remove the row from the screen
    setBlogs((prev) => prev.filter((b) => b.id !== blog.id));
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">ბლოგები</h2>
        <Link to="/admin/blogs/new" className="rounded bg-black px-4 py-2 text-white">
          დაამატე პოსტი
        </Link>
      </div>

      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th className="p-2">მთავარი ფოტო</th>
            <th className="p-2">სათაური</th>
            <th className="p-2">URL</th>
            <th className="p-2">შექმნის თარიღი</th>
            <th className="p-2"></th>
          </tr>
        </thead>
        <tbody>
          {blogs.map((blog) => (
            <tr key={blog.id} className="border-b">
              <td className="p-2">
                {blog.cover_image && (
                  <img src={blog.cover_image} alt="" className="h-12 w-20 object-cover" />
                )}
              </td>
              <td className="p-2">{blog.title}</td>
              <td className="p-2">{blog.url_part}</td>
              <td className="p-2">{new Date(blog.created_at).toLocaleDateString()}</td>
              <td className="flex gap-5 p-2">
                <Link to={`/admin/blogs/${blog.id}/edit`} className="text-blue-600">
                  Edit
                </Link>
                <button onClick={() => handleDelete(blog)} className="text-red-600">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {blogs.length === 0 && <p className="mt-4">No posts yet.</p>}
    </div>
  );
}

export default AdminBlogs;