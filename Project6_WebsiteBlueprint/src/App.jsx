
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import { AboutUs, Contact, Home,Github ,LoginPage, SignUp} from './pages'
import Layout from './layout'
import AuthLayout from './AuthLayout.jsx'

function App() {
  
  return (
     <BrowserRouter >
     <Routes>
      <Route element={<Layout />}>
      <Route path='/' element={<Home></Home>}></Route>
      <Route path='/about' element={<AboutUs></AboutUs>}></Route>
      <Route path='/contact' element={<Contact/>}></Route>
      <Route path='/github' element={<Github/>}></Route>
      </Route>

      <Route path='/auth' element={<AuthLayout/>}>
        <Route path={'/auth/login'} element ={<LoginPage/>}></Route>
         <Route path='/auth/signup' element={<SignUp/>}></Route>
      </Route>



     </Routes>
     </BrowserRouter>
  )
}

export default App
