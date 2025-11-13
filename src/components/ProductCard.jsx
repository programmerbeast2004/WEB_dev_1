import { Link } from 'react-router-dom'

export default function ProductCard({ product }){
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transform hover:-translate-y-3 transition-all duration-300">
      <Link to={`/product/${product.id}`} className="block">
        <div className="h-56 flex items-center justify-center mb-4">
          <img src={product.image} alt={product.title} className="max-h-48 object-contain" />
        </div>
        <h3 className="text-sm font-medium text-gray-900 line-clamp-2">{product.title}</h3>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-lg font-semibold">${product.price.toFixed(2)}</div>
          <div className="text-sm text-gray-500">#{product.category}</div>
        </div>
      </Link>
      <div className="mt-4 flex gap-3">
        <Link to={`/product/${product.id}`} className="flex-1 inline-flex items-center justify-center rounded-full border border-gray-200 py-2 text-sm hover:bg-black hover:text-white transition">View Details</Link>
      </div>
    </div>
  )
}