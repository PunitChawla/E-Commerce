
import { Route, Routes } from 'react-router-dom'
import './App.css'
import AuthLayout from './components/auth/laytout'
import AuthLogin from './pages/auth/login'
import AuthRegister from './pages/auth/register'
import AdminLayout from './components/admin-view/layout'
import AdminDashboard from './pages/admin-view/dashboard'
import AdminProduct from './pages/admin-view/products'
import AdminOrder from './pages/admin-view/order'
import AdminFeatures from './pages/admin-view/features'
import ShoppingLayout from './components/shopping-view/laytout'
import NotFound from './pages/not-found'
import ShoppingHome from './pages/shopping-view/home'
import ShoppingListing from './pages/shopping-view/listing'
import ShoppingAccount from './pages/shopping-view/account'
import ShoppingCheckout from './pages/shopping-view/checkout'
import CheckAuth from './components/common/check-auth'
import UnAuthpage from './pages/un-auth-page/unAuthPage'

function App() {
  const isAuthenticated = false;
  const user ={
    role: 'user'
  }
  return (
    <>
    <div className='flex flex-col overflow-hidden bg-white'>
      <Routes>
        <Route path='/auth'  element = {<CheckAuth  isAuthenticated = {isAuthenticated} user = {user} >
          <AuthLayout/>
          </CheckAuth>}>
            <Route path='login'  element = {<AuthLogin/>} ></Route>
            <Route path='Register'  element = {<AuthRegister/>} ></Route>
        </Route>
        <Route path='/admin'  element = {<CheckAuth isAuthenticated = {isAuthenticated} user = {user}>
          <AdminLayout/>
        </CheckAuth>}>
          <Route path='dashboard' element = {<AdminDashboard/>}></Route>
          <Route path='product' element = {<AdminProduct/>}></Route>
          <Route path='orderes' element = {<AdminOrder/>}></Route>
          <Route path='features' element = {<AdminFeatures/>}></Route>
        </Route>
        <Route path='/shop'  element = {<CheckAuth isAuthenticated = {isAuthenticated} user = {user}>
          <ShoppingLayout/>
        </CheckAuth>}>
           <Route path='home' element = {<ShoppingHome/>}></Route>
           <Route  path='listing' element = {<ShoppingListing/>}/>
           <Route  path='account' element = {<ShoppingAccount/>}/>
           <Route  path='checkout' element = {<ShoppingCheckout/>}/>
        </Route>  
        <Route  path='*' element = {<NotFound/>}></Route>
        <Route path='/unauth-page' element = {<UnAuthpage/>}></Route>
      </Routes>
    </div>
    </>
  )
}

export default App
