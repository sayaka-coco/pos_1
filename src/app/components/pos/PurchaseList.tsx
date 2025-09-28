'use client'

import { PurchaseItem } from '@/lib/types'

interface PurchaseListProps {
  purchaseList: PurchaseItem[]
  onRemoveItem: (code: string) => void
  onClearAll: () => void
  onPurchase: () => void
}

export default function PurchaseList({ 
  purchaseList, 
  onRemoveItem, 
  onClearAll, 
  onPurchase 
}: PurchaseListProps) {
  const totalAmount = purchaseList.reduce((sum, item) => sum + item.total, 0)

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-700">購入リスト</h2>
        {purchaseList.length > 0 && (
          <button
            onClick={onClearAll}
            className="text-sm bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded transition-colors"
          >
            全てクリア
          </button>
        )}
      </div>
      
      {purchaseList.length === 0 ? (
        <p className="text-gray-500 text-center py-8">商品を追加してください</p>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {purchaseList.map((item, index) => (
            <div key={index} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
              <div className="flex-1">
                <p className="font-medium text-gray-800">{item.name}</p>
                <p className="text-sm text-gray-600">
                  {item.price}円 × {item.quantity}
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <p className="font-bold text-lg text-gray-800">{item.total}円</p>
                <button
                  onClick={() => onRemoveItem(item.code)}
                  className="text-red-500 hover:text-red-700 text-sm bg-red-100 hover:bg-red-200 px-2 py-1 rounded transition-colors"
                >
                  削除
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {purchaseList.length > 0 && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <p className="text-xl font-semibold text-gray-700">合計金額</p>
            <p className="text-3xl font-bold text-blue-600">{totalAmount}円</p>
          </div>
          
          <button
            onClick={onPurchase}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-4 px-6 rounded-lg text-xl transition-colors"
          >
            購入
          </button>
        </div>
      )}
    </div>
  )
}