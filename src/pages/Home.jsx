import { useEffect, useState } from 'react'
import axios from 'axios'
import ProductCard from '../components/ProductCard'

export default function Home({ searchQuery }){
  const [products, setProducts] = useState([])
  const [filtered, setFiltered] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    axios.get('https://fakestoreapi.com/products')
      .then(res => {
        setProducts(res.data)
        setFiltered(res.data)
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    if(!searchQuery || searchQuery.trim() === '') {
      setFiltered(products)
      return
    }
    const q = searchQuery.toLowerCase()
    setFiltered(products.filter(p => 
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    ))
  }, [searchQuery, products])

  return (
    <main className="max-w-6xl mx-auto py-8 px-4">
      <section className="banner glass rounded-2xl p-10 mb-8 text-center">
        <h1 className="text-3xl font-bold">Store</h1>
        <p className="text-sm text-gray-600 mt-2">Buy with Web3 wallet</p>
      </section>

      {loading ? (
        <div className="text-center py-20 text-gray-500">Loading products...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-500">No products found for “{searchQuery}”</div>
      ) : (
        <section className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        </section>
      )}
    </main>
  )
}