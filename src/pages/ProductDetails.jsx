import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

export default function ProductDetails(){
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [id])

  if(loading) return <div className="text-center py-20 text-gray-500">Loading product...</div>
  if(!product) return <div className="text-center py-20 text-gray-500">Product not found.</div>

  return (
    <main className="max-w-6xl mx-auto py-8 px-4">
      <div className="bg-white rounded-2xl p-8 shadow-sm flex flex-col md:flex-row gap-8">
        <div className="md:w-1/2 flex items-center justify-center">
          <img src={product.image} alt={product.title} className="max-h-96 object-contain" />
        </div>
        <div className="md:w-1/2">
          <h2 className="text-2xl font-bold">{product.title}</h2>
          <p className="text-sm text-gray-500 mt-2">Category: {product.category}</p>
          <p className="text-gray-700 mt-4">{product.description}</p>
          <div className="mt-6 flex items-center gap-6">
            <div className="text-3xl font-bold">${product.price.toFixed(2)}</div>
            <div className="text-sm text-gray-500">⭐ {product.rating?.rate} · {product.rating?.count} reviews</div>
          </div>
          <div className="mt-6 flex gap-3">
            <Link to="/" className="inline-flex items-center justify-center rounded-full border border-gray-200 py-2 px-5 text-sm hover:bg-black hover:text-white transition">Back to Store</Link>
          </div>
        </div>
      </div>
    </main>
  )
}