import Home from './components/views/Home.jsx'
import Login from './components/views/Login.jsx'
import Register from './components/views/Register.jsx'
import Profile from './components/views/Profile.jsx'
import BookPage from './components/views/BookPage.jsx'
import Library from './components/views/Library.jsx'
import { Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Layout from './components/layout/Layout.jsx'
import Admin from './components/views/Admin.jsx'
import NotFound from './components/views/NotFound.jsx'

function App() {

  return (
  <Routes>
    <Route element={<Layout />}>
      <Route path='/' element={<Home/>}/>

      <Route path='/register' element={<Register/>} />

      <Route path='/login' element={<Login/>}/>

      <Route path='/profile' element={
        <ProtectedRoute>
          <Profile />
        </ProtectedRoute>
      } />

      <Route path='/book/:workId' element={<BookPage />} />
      <Route path='/library' element={
        <ProtectedRoute>
          <Library/>
        </ProtectedRoute>
      }/>

      <Route path='/admin' element={
        <ProtectedRoute>
          <Admin />
        </ProtectedRoute>
      } />

      {/* <Route path='/read/:workId' element={
        <ProtectedRoute>
          <ReaderPage />
        </ProtectedRoute>
      } /> */}

      <Route path='*' element={<NotFound />} />

    </Route>
  </Routes>
  )
}

export default App
