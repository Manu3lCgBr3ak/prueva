import '../../Global.css'

function Planes() {
  return (
    <>
        <div
          className="
            w-[100%]
            bg-red-900

            flex items-center justify-center
            flex-col
            md:flex-row
            pt-20
            pb-20
          "
        >
         <div className='
         w-[80%] md:w-[45%] 
         aspect-square 
         md:translate-x-5

         bg-red-400'></div>
         <div className='
         w-[70%] md:w-[45%] 
         aspect-square 
         bg-yellow-400 
         -translate-y-10
         md:-translate-y-0
         md:-translate-x-5
         -rotate-5 
         '></div>
      </div>
    </>
  )
}

export default Planes
