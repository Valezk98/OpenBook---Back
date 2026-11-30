import './App.css'
import Home from './components/views/Home.jsx'
import Login from './components/views/Login.jsx'
import Register from './components/views/Register.jsx'
import Profile from './components/views/Profile.jsx'
import BookPage from './components/views/BookPage.jsx'
import Library from './components/views/Library.jsx'
import { Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Header from './components/layout/Header.jsx'

function App() {

  return (
<>
  <Header />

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
