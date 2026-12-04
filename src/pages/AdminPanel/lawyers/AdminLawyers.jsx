import { Link } from "react-router-dom";
import { supabase } from "../../../lib/supabaseClient";
import useFetch from "../../../hooks/useFetch";
import { removeByUrls } from "../../../utils/storage";

function AdminLawyers() {
  const {
    data: lawyers,
    setData: setLawyers,
    loading,
    error,
  } = useFetch("lawyers");

  async function handleDelete(lawyer) {
    if (!window.confirm(`Delete ${lawyer.full_name}?`)) return;

    // 1. delete the row from the table
    const { error } = await supabase
      .from("lawyers")
      .delete()
      .eq("id", lawyer.id);
    if (error) return alert(error.message);

    // 2. delete the photo file from Storage
    await removeByUrls("lawyers", [lawyer.photo_url]);

    // 3. remove the row from the screen
    setLawyers((prev) => prev.filter((l) => l.id !== lawyer.id));
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">ადვოკატები</h2>
        <Link
          to="/admin/lawyers/new"
          className="rounded bg-black px-4 py-2 text-white"
        >
          დაამატე ადვოკატი
        </Link>
      </div>

      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th className="p-2">ფოტო</th>
            <th className="p-2">სახელი</th>
            <th className="p-2">ძირითადი სპეციალობა</th>
            <th className="p-2"></th>
          </tr>
        </thead>
        <tbody>
          {lawyers.map((lawyer) => (
            <tr key={lawyer.id} className="border-b">
              <td className="p-2">
                {lawyer.photo_url && (
                  <img
                    src={lawyer.photo_url}
                    alt={lawyer.full_name}
                    className="h-16 w-12 object-cover"
                  />
                )}
              </td>
              <td className="p-2">{lawyer.full_name}</td>
              <td className="p-2">{lawyer.primary_practice_area_heading}</td>
              <td className="flex gap-5 p-2">
                <Link
                  to={`/admin/lawyers/${lawyer.id}/edit`}
                  className="text-blue-600"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(lawyer)}
                  className="text-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {lawyers.length === 0 && <p className="mt-4">No lawyers yet.</p>}
    </div>
  );
}

export default AdminLawyers;
