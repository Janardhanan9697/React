import './App.css'
import { Routes, Route, Link } from 'react-router-dom'

import Home from './components/home'
import About from './components/about'
import Blog from './components/blog'
import Login from './components/login'
import Contact from './components/contact'

function App() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">MyApp</h2>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/blog">Blog</Link></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  )
}

export default App