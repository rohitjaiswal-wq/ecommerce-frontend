"use client"

import { useEffect, useState } from "react"
import { getAllProducts } from "@/services/product.service"
import { assignProducts } from "@/services/category.service"

export default function AssignProductsModal({ isOpen, onClose, category, refreshCategories }) {
  const [products, setProducts] = useState([])
  const [selectedProducts, setSelectedProducts] = useState([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    if (isOpen) fetchProducts()
  }, [isOpen])

  const fetchProducts = async () => {
    try {
      const res = await getAllProducts()
      setProducts(res.products || [])
      const assigned = category.products.map(
        (item) => item.productId
      )
      setSelectedProducts(assigned)
    } catch (error) {
      console.log(error)
    }
  }

  const toggleProduct = (productId) => {
    setSelectedProducts((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    )
  }

  const handleSave = async () => {
    try {
      await assignProducts(category.id, selectedProducts)
      refreshCategories()
      onClose()
    } catch (error) {
      console.log(error)
    }
  }

  const filtered = products.filter((p) =>
    (p.title || "").toLowerCase().includes(search.toLowerCase())
  )

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#111] border border-gray-800 rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col text-white shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800 shrink-0">
          <div>
            <h2 className="text-lg font-semibold">Assign Products</h2>
            <p className="text-xs text-gray-500 mt-0.5">
              {category?.name} · {selectedProducts.length} selected
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white cursor-pointer"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Search */}
        <div className="px-4 pt-4 shrink-0">
          <div className="flex items-center gap-3 bg-black/40 border border-gray-800 focus-within:border-gray-700 rounded-xl px-4 transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-600 shrink-0">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-transparent py-3 text-sm text-white placeholder:text-gray-600 outline-none"
            />
          </div>
        </div>

        {/* Product list */}
        <div className="overflow-y-auto flex-1 p-4 space-y-2">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-gray-600 text-sm">No products found</div>
          ) : (
            filtered.map((product) => (
              <label
                key={product.id}
                className={`flex items-center gap-4 p-3 rounded-xl border cursor-pointer transition-all cursor-pointer ${selectedProducts.includes(product.id)
                    ? "bg-indigo-500/10 border-indigo-500/30"
                    : "bg-black/30 border-gray-800 hover:border-gray-700"
                  }`}
              >
                <input
                  type="checkbox"
                  checked={selectedProducts.includes(product.id)}
                  onChange={() => toggleProduct(product.id)}
                  className="w-4 h-4 accent-indigo-500 shrink-0"
                />
                <img
                  src={product.thumbnail || "https://placehold.co/100x100/111/333?text=?"}
                  alt={product.title}
                  className="w-12 h-12 rounded-lg object-cover border border-gray-800 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{product.title || "Untitled Product"}</p>
                  <p className="text-xs text-gray-500 truncate">{product.slug}</p>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium shrink-0 ${product.status === "ACTIVE"
                    ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                    : "bg-gray-800 text-gray-400"
                  }`}>
                  {product.status}
                </span>
              </label>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 p-4 border-t border-gray-800 shrink-0">
          <button
            onClick={onClose}
            className="flex-1 border border-gray-700 hover:border-gray-600 text-gray-300 hover:text-white py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 bg-white text-black py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
          >
            Save ({selectedProducts.length})
          </button>
        </div>
      </div>
    </div>
  )
}



