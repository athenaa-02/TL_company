import { supabase } from "../lib/supabaseClient"; 

// uploads a file to `${folder}/${prefix}-<unique>.ext` and returns its public URL
export async function uploadImage(bucket, folder, file, prefix) {
  const ext = file.name.split(".").pop().toLowerCase();
  const path = `${folder}/${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}.${ext}`;
  const { error } = await supabase.storage.from(bucket).upload(path, file);
  if (error) throw error;
  return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl;
}

// turns a public URL back into a storage path
function pathFromUrl(bucket, url) {
  const marker = `/object/public/${bucket}/`;
  const i = url.indexOf(marker);
  return i === -1 ? null : decodeURIComponent(url.slice(i + marker.length));
}

// deletes the files behind a list of public URLs (works for your old root files too)
export async function removeByUrls(bucket, urls) {
  const paths = urls.filter(Boolean).map((u) => pathFromUrl(bucket, u)).filter(Boolean);
  if (paths.length) await supabase.storage.from(bucket).remove(paths);
}