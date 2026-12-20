import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch";

function LawyersGeneral() {
  const { data, loading, error } = useFetch("lawyers");


//i should make a good loader 
  if (loading) return <div className="h-200"></div>;
  if (error) return <div className="h-200"></div>;

  return (
    <>
      <div className="flex mt-25 mb-25 sm:mt-30.25 sm:mb-28.25 flex-wrap justify-center gap-25 sm:gap-15 lg:gap-30 xl:gap-50  items-center ">
        {data.map((lawyer) => (
          <Link to={`/about#lawyer-${lawyer.id}`} key={lawyer.id}>
            <div key={lawyer.id} className="card flex flex-col gap-9 ">
              <div className="w-70 h-108 md:w-74.25 md:h-113.25  hover:scale-102 transition-transform duration-600  ">
                <img
                  src={lawyer.photo_url}
                  className="w-full h-full object-cover"
                  alt={lawyer.full_name}
                  loading="lazy"
                />
              </div>
              <h3 className="font-bold text-accent text-2xl text-center">
                {lawyer.full_name}
              </h3>
              <div className="w-70 md:w-74.25 border border-accent p-4">
                <p className="line-clamp-3 text-heading"> {lawyer.bio}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

export default LawyersGeneral;
