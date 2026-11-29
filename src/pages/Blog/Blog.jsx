import TransparentBox from "../../components/layout/TransparentBox";
import FetchBlogs from "../../components/blogs/FetchBlogs";

function Blog() {
  return (
    <>
      <div className="mobile_bg xs:desktop_bg pb-15  flex justify-center items-end px-2  bg-fixed min-h-180 w-full bg-cover bg-no-repeat xs:bg-cover xs:bg-top">
         <div >

          <TransparentBox />
          </div>
    

      </div>
      <div className="px-2">
        <FetchBlogs />
      </div>
    </>
  );
}

export default Blog;
