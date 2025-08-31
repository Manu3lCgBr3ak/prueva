import HeroPage from '../secciones/paginaprincipal/HeroPage'
import Beneficios from '../secciones/paginaprincipal/Beneficios'
import Planes from '../secciones/paginaprincipal/Planes'
import '../Global.css'

function PaginaPrincipal() {
  return (
    <>
        <div className='w-[100%] flex flex-col items-center justify-center'>
            <HeroPage />
            <Beneficios />
            <Planes />
        </div>
    </>
  )
}

export default PaginaPrincipal
