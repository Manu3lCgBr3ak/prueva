import { useState } from 'react'
import './GLobal.css'

import PaginaPrincipal from './paginas/PaginaPrincipal'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <PaginaPrincipal />
    </>
  )
}

export default App
