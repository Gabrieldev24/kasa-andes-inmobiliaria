import { Route, Routes } from 'react-router-dom'
import LayoutPrincipal from '@/layouts/LayoutPrincipal'
import ContactoPage from '@/pages/ContactoPage'
import HomePage from '@/pages/HomePage'
import ModalidadesPage from '@/pages/ModalidadesPage'
import NosotrosPage from '@/pages/NosotrosPage'
import NotFoundPage from '@/pages/NotFoundPage'
import ProyectosPage from '@/pages/ProyectosPage'
import { ROUTES } from '@/router/routes'

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<LayoutPrincipal />}>
        <Route index element={<HomePage />} />
        <Route path={ROUTES.PROYECTOS} element={<ProyectosPage />} />
        <Route path={ROUTES.MODALIDADES} element={<ModalidadesPage />} />
        <Route path={ROUTES.NOSOTROS} element={<NosotrosPage />} />
        <Route path={ROUTES.CONTACTO} element={<ContactoPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
