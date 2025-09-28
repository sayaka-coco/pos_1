'use client'

interface ProductInputProps {
  productCode: string
  setProductCode: (code: string) => void
  onSearch: () => void
}

export default function ProductInput({ productCode, setProductCode, onSearch }: ProductInputProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-700">商品コード入力</h2>
      <div className="space-y-4">
        <input
          type="text"
          value={productCode}
          onChange={(e) => setProductCode(e.target.value)}
          placeholder="商品コードを入力（例: 1234567890）"
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-lg text-center"
          onKeyPress={(e) => e.key === 'Enter' && onSearch()}
        />
        <button
          onClick={onSearch}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-colors"
        >
          商品コード読み込み
        </button>
      </div>
      
      {/* サンプル商品コード表示 */}
      <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-yellow-800 mb-2">サンプル商品コード</h3>
        <div className="text-xs text-yellow-700 space-y-1">
          <p>1234567890 → おーいお茶（150円）</p>
          <p>2345678901 → ソフラン（300円）</p>
          <p>3456789012 → 福島産うりん菓（185円）</p>
          <p>4567890123 → タイガー島ブラシ（200円）</p>
          <p>5678901234 → 西谷サイダー（160円）</p>
        </div>
      </div>
    </div>
  )
}