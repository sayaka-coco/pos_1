'use client'

import { Product } from '@/lib/types'

interface ProductDisplayProps {
  product: Product
}

export default function ProductDisplay({ product }: ProductDisplayProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-700">商品情報</h2>
      <div className="space-y-3">
        <div className="bg-gray-50 p-4 rounded-lg">
          <p className="text-lg font-medium text-gray-800">{product.name}</p>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg">
          <p className="text-2xl font-bold text-green-600">{product.price}円</p>
        </div>
      </div>
    </div>
  )
}