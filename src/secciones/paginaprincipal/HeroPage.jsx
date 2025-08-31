import '../../Global.css'
import Ventana from '../../componentes/Ventana'

function HeroPage() {
  return (
    <>
        <div
          className="
            relative
            w-[100%]
            flex flex-col items-center justify-center 
            Arcadia__background
            pt-[2.5rem]
            md:pt-[5rem]
          "
        >
          <div className='w-[80%] bg-[#D9D9D9] aspect-[16/7] md:aspect-[16/3]'></div>
          <div className='w-[70%] bg-red-600 aspect-[9/16] md:aspect-[16/9] -translate-y-15'></div>
          <img src="/Logo_Arcadia_Paginas_Web_Personalizadas.webp" alt="" className='
          absolute 
          bottom-0 
          w-[80%]
          md:w-[50%]
          -translate-y-5'/>
      </div>
    </>
  )
}

export default HeroPage
