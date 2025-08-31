import '../../Global.css'

function Beneficios() {
  return (
    <>
        <div
          className="
            w-[100%]
            bg-gray-800

            flex items-center justify-center
            flex-col
            md:flex-row
            pt-20
            pb-20
            gap-10
          "
        >
         <div className='w-[80%] md:w-[25%] aspect-square bg-red-400'></div>
         <div className='w-[80%] md:w-[25%] aspect-square bg-yellow-400'></div>
         <div className='w-[80%] md:w-[25%] aspect-square bg-green-400'></div>
      </div>
    </>
  )
}

export default Beneficios
