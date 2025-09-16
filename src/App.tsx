import { Route, Routes } from 'react-router-dom'
import './App.css'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import AdminPage from './pages/AdminPage'
import ChildrenDashboardPage from './pages/ChildrenDashboardPage'
import ConfigDashboardPage from './pages/ConfigDashboardPage'
import LandingPage from './pages/LandingPage'
import PrivateRoutes from './components/PrivateRoutes'
import Nav from './components/Nav'
import PublicLayout from './routes/layout/PublicLayout'
import ProductsPage from './pages/ProductsPage'
import ProductDetailPage from './pages/ProductDetailPage'

function App() {

  const isLogged = false

  return (
    <>
      <Nav />
      <Routes>
        <Route element={<PublicLayout />} >
          <Route index element={<LandingPage />} />
          <Route path='/login' element={<LoginPage />} />
        </Route>

        <Route element={<PrivateRoutes isLogged={isLogged} />} >
          <Route path='/dashboard' element={<DashboardPage />} >
            <Route index element={<ChildrenDashboardPage />} />

            <Route path="config" element={<ConfigDashboardPage />} />
          </Route>
          <Route path="products" element={<ProductsPage />} >
              <Route path=":id" element={<ProductDetailPage />} />
            </Route>
          <Route path='/admin' element={<AdminPage />} />
        </Route>


        <Route path='*' element={<h1>NOT FOUND</h1>} />
      </Routes>
    </>
  )
}

export default App
