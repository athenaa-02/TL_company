import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { supabase } from "../../../lib/supabaseClient";
import useFetch from "../../../hooks/useFetch";
import { uploadImage, removeByUrls } from "../../../utils/storage";

const emptyForm = {
  full_name: "",
  primary_practice_area_heading: "",
  primary_practice_area: "",
  bio: "",
};

const inputClass = "w-full rounded border p-2";

function LawyerForm() {
  const { id } = useParams(); // there is an id only on the edit page
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const { data: lawyers, loading, error: loadError } = useFetch("lawyers");
  const lawyer = isEdit ? lawyers.find((l) => String(l.id) === id) : null;

  const [form, setForm] = useState(emptyForm);
  const [photoUrl, setPhotoUrl] = useState(""); // photo that is already saved
  const [newPhoto, setNewPhoto] = useState(null); // new file the admin picked
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // on the edit page, fill the form with the lawyer's current data
  useEffect(() => {
    if (!lawyer) return;
    setForm({
      full_name: lawyer.full_name ?? "",
      primary_practice_area_heading: lawyer.primary_practice_area_heading ?? "",
      primary_practice_area: lawyer.primary_practice_area ?? "",
      bio: lawyer.bio ?? "",
    });
    setPhotoUrl(lawyer.photo_url ?? "");
  }, [lawyer]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!isEdit && !newPhoto) return setError("Please choose a photo.");
    setSaving(true);

    try {
      let lawyerId = id;

      if (isEdit) {
        // edit: update the existing row
        const { error } = await supabase
          .from("lawyers")
          .update(form)
          .eq("id", id);
        if (error) throw error;
      } else {
        // add: create the row first, so we get its id for the photo folder
        const { data, error } = await supabase
          .from("lawyers")
          .insert(form)
          .select()
          .single();
        if (error) throw error;
        lawyerId = data.id;
      }

      // upload the new photo (if there is one) and save its link
      if (newPhoto) {
        const url = await uploadImage("lawyers", lawyerId, newPhoto, "photo");
        const { error } = await supabase
          .from("lawyers")
          .update({ photo_url: url })
          .eq("id", lawyerId);
        if (error) throw error;

        // the old photo is not needed anymore, delete it
        if (photoUrl) await removeByUrls("lawyers", [photoUrl]);
      }

      navigate("/admin/lawyers");
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  if (loading) return <p>Loading...</p>;
  if (loadError) return <p className="text-red-600">{loadError}</p>;
  if (isEdit && !lawyer) return <p>ადვოკატი არ მოიძებნა</p>;

  const preview = newPhoto ? URL.createObjectURL(newPhoto) : photoUrl;

  return (
    <form onSubmit={handleSubmit} className="flex max-w-xl flex-col gap-7">
      <h2 className="text-2xl font-bold">
        {isEdit ? "შეცვალე ადვოკატის მონაცემები" : "დაამატე ადვოკატი"}
      </h2>

      <label>
        ადვოკატის სახელი, გვარი:
        <input
          name="full_name"
          value={form.full_name}
          onChange={handleChange}
          required
          className={inputClass}
        />
      </label>

      <label>
        ბიოგრაფია, როლი, ზოგადი გამოცდილება:{" "}
        <span className="text-sm text-gray-500">({form.bio.length}/500)</span>
        <textarea
          name="bio"
          value={form.bio}
          onChange={handleChange}
          maxLength={500}
          rows={4}
          required
          className={inputClass}
        />
      </label>

      <label>
        მთავარი სამუშაო მიმართულება (ძირითადი სპეციალობა):
        <input
          name="primary_practice_area_heading"
          value={form.primary_practice_area_heading}
          onChange={handleChange}
          className={inputClass}
          placeholder="მაგ: ადმინისტრაციული სამართალი"
        />
      </label>

      <label>
        მთავარი სამუშაო მიმართულების აღწერა/მიღწევები/გამოცდილება:
         <span className="text-sm text-gray-500">({form.primary_practice_area.length}/500)</span>
        <textarea
          name="primary_practice_area"
          value={form.primary_practice_area}
          onChange={handleChange}
          rows={3}
           maxLength={500}
          className={inputClass}
        />
      </label>

      <label className="cursor-pointer">
        ფოტოს ატვირთვა: <span className="text-xs inline-block  text-gray-500">(ფოტო უნდა იყოს .webp ფორმატში, თუ არ არის გადაიყვანეთ და ისე ატვირთეთ)</span>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setNewPhoto(e.target.files[0] ?? null)}
          className={`${inputClass} cursor-pointer`}
          required

        />
      </label>
      {preview && (
        <img src={preview} alt="preview" className="h-48 w-36 object-cover" />
      )}

      {error && <p className="text-red-600">{error}</p>}

      <div className="flex gap-3">
        <button
          disabled={saving}
          className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save"}
        </button>
        <Link to="/admin/lawyers" className="px-4 py-2">
          Cancel
        </Link>
      </div>
    </form>
  );
}

export default LawyerForm;
