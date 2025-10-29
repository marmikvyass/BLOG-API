import './App.css'
import Blog from './components/Blog'
import Login from './components/Login'
import Signup from './components/Signup'
import {Routes, Route} from "react-router-dom"
import { ToastContainer, toast } from 'react-toastify';

function App() {
  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path="/blog" element={<Blog/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>
      </Routes>
    </>
  )
}

export default App
