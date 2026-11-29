import './App.css'
import Home from './components/views/Home.jsx'
import Login from './components/views/Login.jsx'
import Register from './components/views/Register.jsx'
import Profile from './components/views/Profile.jsx'
import BookPage from './components/views/BookPage.jsx'
import Library from './components/views/Library.jsx'
import { Route, Routes, Link } from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from './context/AuthContext.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'



function App() {

  const {user, logout}= useContext(AuthContext)

 return (
<>
  <header>
    <nav>
      <Link to="/">Booktrack</Link>
      <Link to="/">Inicio</Link>

      {!user ? (
        <>
        <Link to="/Login">Ingresar</Link>
        <Link to ="/Register">Registrarse</Link>
        </>
      ) : (
        <>
        <Link to="/profile">{user.name}</Link>
        <Link to="/Library">Mi biblioteca</Link>
        <button onClick={logout}>
          Cerrar sesión
        </button>
        </>
      )}
    </nav>
  </header>


  <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/register' element={<Register/>} />
    <Route path='/login' element={<Login/>}/>
    <Route path='/profile' element={
      <ProtectedRoute>
        <Profile />
      </ProtectedRoute>
    }>
    </Route>
    <Route path='/book/:workId' element={<BookPage />} />
    
    <Route path='/library' element={
        <ProtectedRoute>
        <Library/>
        </ProtectedRoute>
    }/>
  </Routes>
 
 
 </>)
}

export default App
