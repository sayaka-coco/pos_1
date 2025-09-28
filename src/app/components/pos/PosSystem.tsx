'use client'

import { useState } from 'react'
import ProductInput from './ProductInput'
import ProductDisplay from './ProductDisplay'
import PurchaseList from './PurchaseList'
import { Product, PurchaseItem } from '@/lib/types'
import { sampleProducts } from '@/data/sampleProducts'

export default function PosSystem() {
  const [productCode, setProductCode] = useState('')
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null)
  const [purchaseList, setPurchaseList] = useState<PurchaseItem[]>([])

  // 商品検索
  const handleProductSearch = () => {
    const product = sampleProducts[productCode]
    if (product) {
      setCurrentProduct({
        code: productCode,
        name: product.name,
        price: product.price
      })
    } else {
      setCurrentProduct(null)
      alert('商品が見つかりません')
    }
  }

  // 購入リストに追加
  const handleAddToList = () => {
    if (currentProduct) {
      const existingItem = purchaseList.find(item => item.code === currentProduct.code)
      
      if (existingItem) {
        setPurchaseList(purchaseList.map(item =>
          item.code === currentProduct.code
            ? { ...item, quantity: item.quantity + 1, total: (item.quantity + 1) * item.price }
            : item
        ))
      } else {
        setPurchaseList([...purchaseList, {
          ...currentProduct,
          quantity: 1,
          total: currentProduct.price
        }])
      }
      
      setProductCode('')
      setCurrentProduct(null)
    }
  }

  // 商品削除
  const handleRemoveFromList = (codeToRemove: string) => {
    setPurchaseList(purchaseList.filter(item => item.code !== codeToRemove))
  }

  // 購入処理
  const handlePurchase = async () => {
    if (purchaseList.length === 0) {
      alert('商品を追加してください')
      return
    }
    
    const totalAmount = purchaseList.reduce((sum, item) => sum + item.total, 0)
    
    try {
      // API呼び出し（後で実装）
      // await fetch('/api/purchase', { ... })
      
      alert(`購入完了！合計金額: ${totalAmount}円`)
      setPurchaseList([])
      setCurrentProduct(null)
      setProductCode('')
    } catch {
      alert('購入処理でエラーが発生しました')
    }
  }

  // 全クリア
  const handleClearAll = () => {
    setPurchaseList([])
    setCurrentProduct(null)
    setProductCode('')
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          POSレジシステム
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 左側：商品入力・表示エリア */}
          <div className="space-y-6">
            <ProductInput
              productCode={productCode}
              setProductCode={setProductCode}
              onSearch={handleProductSearch}
            />
            
            {currentProduct && (
              <>
                <ProductDisplay product={currentProduct} />
                <button
                  onClick={handleAddToList}
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-lg text-lg transition-colors"
                >
                  追加
                </button>
              </>
            )}
          </div>

          {/* 右側：購入リスト */}
          <PurchaseList
            purchaseList={purchaseList}
            onRemoveItem={handleRemoveFromList}
            onClearAll={handleClearAll}
            onPurchase={handlePurchase}
          />
        </div>
      </div>
    </div>
  )
}