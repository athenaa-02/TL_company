import useFetch from "../../hooks/useFetch";

function FetchBlogs() {
  const { data, loading, error } = useFetch("blogs");
  console.log(data, loading, error);
    return (
    <>
        {loading && <p>Loading...</p>}
        {error && <p>Error: {error}</p>}
        {data && data.map((blog) => (
            <div key={blog.id} className="border p-4 mb-4">
               < img src={blog.cover_image} alt={blog.title} className="mb-4" />
                <h2 className="text-xl font-bold">{blog.title}</h2>
                <p>{blog.short_preview_text}</p>

            </div>
        ))}
    </>
  )
}

export default FetchBlogs