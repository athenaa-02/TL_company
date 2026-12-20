
function Columns() {
  return (
   <>
       <picture className="block w-full ">
        <source
          media="(min-width: 1200px)"
          srcSet="/columns/columns-big-desktop.webp"
          width="1440"
          height="498"
        />
        <source
          media="(min-width: 425px)"
          srcSet="/columns/columns-desktop.webp"
          width="1440"
          height="748"
        />
        <img
          src="/columns/columns-mobile.webp"
          width="358"
          height="542"
          alt="Our practice areas"
          className="block h-auto w-full m-auto max-h-130 lg:max-h-150 lg:max-w-500"
        />
      </picture>
   </>
  )
}

export default Columns