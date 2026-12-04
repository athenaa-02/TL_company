import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { supabase } from "../../../lib/supabaseClient";
import useFetch from "../../../hooks/useFetch";
import { uploadImage, removeByUrls } from "../../../utils/storage";

const emptyForm = { title: "", url_part: "", short_preview_text: "", content: "" };
const inputClass = "w-full rounded border p-2";

function BlogForm() {
  const { id } = useParams(); // there is an id only on the edit page
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const { data: blogs, loading, error: loadError } = useFetch("blogs");
  const blog = isEdit ? blogs.find((b) => String(b.id) === id) : null;

  const [form, setForm] = useState(emptyForm);
  const [coverUrl, setCoverUrl] = useState(""); // saved cover image
  const [newCover, setNewCover] = useState(null); // new cover file
  const [savedExtras, setSavedExtras] = useState([]); // saved additional images
  const [removedExtras, setRemovedExtras] = useState([]); // saved images the admin removed
  const [newExtras, setNewExtras] = useState([]); // new additional files
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // on the edit page, fill the form with the post's current data
  useEffect(() => {
    if (!blog) return;
    setForm({
      title: blog.title ?? "",
      url_part: blog.url_part ?? "",
      short_preview_text: blog.short_preview_text ?? "",
      content: blog.content ?? "",
    });
    setCoverUrl(blog.cover_image ?? "");
    setSavedExtras(blog.additional_images ?? []);
  }, [blog]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function removeSavedExtra(url) {
    setSavedExtras((prev) => prev.filter((u) => u !== url));
    setRemovedExtras((prev) => [...prev, url]); // deleted from Storage when saving
  }

  function removeNewExtra(index) {
    setNewExtras((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!isEdit && !newCover) return setError("Please choose a cover image.");
    setSaving(true);

    try {
      let blogId = id;

      // 1. save the text fields
      if (isEdit) {
        const { error } = await supabase.from("blogs").update(form).eq("id", id);
        if (error) throw error;
      } else {
        // new post: create the row first, so we get its id for the image folder
        const { data, error } = await supabase
          .from("blogs")
          .insert({ ...form, cover_image: "" }) // the real link is saved in step 2
          .select()
          .single();
        if (error) throw error;
        blogId = data.id;
      }

      // 2. upload images
      let finalCover = coverUrl;
      if (newCover) {
        finalCover = await uploadImage("blogs", blogId, newCover, "cover");
      }

      const uploadedExtras = [];
      for (const file of newExtras) {
        uploadedExtras.push(await uploadImage("blogs", blogId, file, "extra"));
      }

      const { error } = await supabase
        .from("blogs")
        .update({
          cover_image: finalCover,
          additional_images: [...savedExtras, ...uploadedExtras],
        })
        .eq("id", blogId);
      if (error) throw error;

      // 3. delete files that are not needed anymore
      const filesToDelete = [...removedExtras];
      if (newCover && coverUrl) filesToDelete.push(coverUrl); // old cover
      await removeByUrls("blogs", filesToDelete);

      navigate("/admin/blogs");
    } catch (err) {
      // 23505 is the database code for "this value already exists"
      setError(
        err.code === "23505"
          ? "This URL part is already used by another post."
          : err.message
      );
      setSaving(false);
    }
  }

  if (loading) return <p>Loading...</p>;
  if (loadError) return <p className="text-red-600">{loadError}</p>;
  if (isEdit && !blog) return <p>Post not found.</p>;

  const coverPreview = newCover ? URL.createObjectURL(newCover) : coverUrl;

  return (
    <form onSubmit={handleSubmit} className="flex max-w-2xl flex-col gap-4">
      <h2 className="text-2xl font-bold">{isEdit ? "Edit post" : "Add post"}</h2>

      <label>
        Title
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          required
          className={inputClass}
        />
      </label>

      <label>
        URL part{" "}
        <span className="text-sm text-gray-500">
          (small letters, numbers and dashes only, for example family-law)
        </span>
        <input
          name="url_part"
          value={form.url_part}
          onChange={handleChange}
          pattern="[a-z0-9\-]+"
          required
          className={inputClass}
        />
      </label>

      <label>
        Short preview text{" "}
        <span className="text-sm text-gray-500">({form.short_preview_text.length}/200)</span>
        <textarea
          name="short_preview_text"
          value={form.short_preview_text}
          onChange={handleChange}
          maxLength={200}
          rows={3}
          required
          className={inputClass}
        />
      </label>

      <label>
        Content
        <textarea
          name="content"
          value={form.content}
          onChange={handleChange}
          rows={14}
          required
          className={inputClass}
        />
      </label>

      <label>
        Cover image
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setNewCover(e.target.files[0] ?? null)}
          className={inputClass}
          required
        />
      </label>
      {coverPreview && (
        <img src={coverPreview} alt="cover preview" className="h-80  object-cover" />
      )}

      <div>
        <p>Additional images</p>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => {
            setNewExtras((prev) => [...prev, ...Array.from(e.target.files)]);
            e.target.value = ""; // lets the admin pick the same file again
          }}
          className={inputClass}
        />

        <div className="mt-3 flex flex-wrap gap-3">
          {savedExtras.map((url) => (
            <div key={url} className="relative">
              <img src={url} alt="" className="h-24 w-24 object-cover" />
              <button
                type="button"
                onClick={() => removeSavedExtra(url)}
                className="absolute right-0 top-0 bg-red-600 px-1.5 text-white"
              >
                ×
              </button>
            </div>
          ))}

          {newExtras.map((file, i) => (
            <div key={`${file.name}-${i}`} className="relative">
              <img
                src={URL.createObjectURL(file)}
                alt=""
                className="h-24 w-24 object-cover opacity-80"
              />
              <button
                type="button"
                onClick={() => removeNewExtra(i)}
                className="absolute right-0 top-0 bg-red-600 px-1.5 text-white"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      {error && <p className="text-red-600">{error}</p>}

      <div className="flex gap-3">
        <button disabled={saving} className="rounded bg-black px-4 py-2 text-white disabled:opacity-50">
          {saving ? "Saving..." : "Save"}
        </button>
        <Link to="/admin/blogs" className="px-4 py-2">
          Cancel
        </Link>
      </div>
    </form>
  );
}

export default BlogForm;