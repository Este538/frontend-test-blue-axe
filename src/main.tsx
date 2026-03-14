import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from '@/app/store'
import App from './App'
import '@/estilos/global.css'

const elementoRaiz = document.getElementById('root')
if (!elementoRaiz) throw new Error('No se encontró el elemento raíz')

createRoot(elementoRaiz).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>
)
