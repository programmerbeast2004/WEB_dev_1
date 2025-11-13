import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'

export default function App() {
  const [search, setSearch] = useState('')
  return (
    <Router>
      <div className="min-h-screen">
        <Navbar onSearch={setSearch} />
        <Routes>
          <Route path='/' element={<Home searchQuery={search} />} />
          <Route path='/product/:id' element={<ProductDetails />} />
        </Routes>
      </div>
    </Router>
  )
}