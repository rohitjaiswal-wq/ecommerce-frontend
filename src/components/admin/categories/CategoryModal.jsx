"use client"

import { useEffect, useState } from "react"
import Cookies from "js-cookie"
import { createCategory, updateCategory } from "@/services/category.service"
import { getProducts } from "@/services/product.service"

export default function CategoryModal({ isOpen, onClose, initialData, refreshCategories }) {
  const [formData, setFormData] = useState({ name: "", slug: "", description: "", image: "" })
  const [previewImage, setPreviewImage] = useState("")
  const [imageFile, setImageFile] = useState(null)
  const [products, setProducts] = useState([])
  const [selectedProducts, setSelectedProducts] = useState([])
  const [showProducts, setShowProducts] = useState(false)

  const token = Cookies.get("token")

  useEffect(() => {
    fetchProducts()
    if (initialData) {
      setFormData({
        name: initialData.name || "",
        slug: initialData.slug || "",
        description: initialData.description || "",
        image: initialData.image || "",
      })
      setPreviewImage(initialData.image || "")
    }
  }, [initialData])

  const fetchProducts = async () => {
    try {
      const res = await getProducts()
      setProducts(res.products || [])
    } catch (error) {
      console.log(error)
    }
  }

  const toggleProduct = (productId) => {
    setSelectedProducts((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const submitData = new FormData()
      submitData.append("name", formData.name)
      submitData.append("slug", formData.slug)
      submitData.append("description", formData.description)
      submitData.append("productIds", JSON.stringify(selectedProducts))
      if (imageFile) submitData.append("image", imageFile)

      if (initialData) {
        await updateCategory(initialData.id, submitData)
      } else {
        await createCategory(submitData)
      }

      refreshCategories()
      onClose()
    } catch (error) {
      console.log(error)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#111] border border-gray-800 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto text-white shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <div>
            <h2 className="text-lg font-semibold text-white">
              {initialData ? "Edit Category" : "New Category"}
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              {initialData ? "Update category details" : "Fill in the details below"}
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

        <form onSubmit={handleSubmit} className="p-6 space-y-5">

          {/* Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">Category Name</label>
            <input
              type="text"
              placeholder="e.g. Winter Collection"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-black/50 border border-gray-700 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition-all"
            />
          </div>

          {/* Slug */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">Slug</label>
            <div className="flex items-center bg-black/50 border border-gray-700 focus-within:border-indigo-500/50 focus-within:ring-2 focus-within:ring-indigo-500/10 rounded-xl px-4 transition-all">
              <span className="text-gray-600 text-sm">/</span>
              <input
                type="text"
                placeholder="winter-collection"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                className="flex-1 bg-transparent py-3 px-1 text-sm text-white placeholder:text-gray-600 outline-none"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">Description</label>
            <textarea
              placeholder="Brief description of this category..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-black/50 border border-gray-700 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition-all resize-none"
              rows={3}
            />
          </div>

          {/* Image */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">Category Image</label>

            {(imageFile || formData.image) ? (
              <div className="relative rounded-xl overflow-hidden border border-gray-800">
                <img
                  src={imageFile ? URL.createObjectURL(imageFile) : formData.image}
                  alt="Category"
                  className="w-full h-48 object-cover"
                />
                <button
                  type="button"
                  onClick={() => { setImageFile(null); setFormData({ ...formData, image: "" }) }}
                  className="absolute top-3 right-3 bg-black/70 hover:bg-red-500/80 text-white w-8 h-8 rounded-full flex items-center justify-center transition-colors border border-white/10"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-800 hover:border-gray-700 rounded-xl p-8 cursor-pointer transition-colors bg-black/20 group">
                <div className="w-10 h-10 bg-gray-800 group-hover:bg-gray-700 rounded-xl flex items-center justify-center mb-3 transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-400">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                </div>
                <p className="text-sm text-gray-400 font-medium mb-1">Upload image</p>
                <p className="text-xs text-gray-600">PNG, JPG up to 10MB</p>
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0]
                    if (!file) return
                    setImageFile(file)
                  }}
                />
              </label>
            )}
          </div>

          {/* Browse Products button */}
          <button
            type="button"
            onClick={() => setShowProducts(true)}
            className="w-full flex items-center justify-between bg-black/30 border border-gray-700 hover:border-gray-600 px-4 py-3 rounded-xl transition-colors group cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 bg-gray-800 rounded-lg flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-400">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
              </div>
              <span className="text-sm text-gray-300">Assign Products</span>
            </div>
            <div className="flex items-center gap-2">
              {selectedProducts.length > 0 && (
                <span className="text-xs bg-indigo-500/20 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-full">
                  {selectedProducts.length} selected
                </span>
              )}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-600 group-hover:text-gray-400 transition-colors">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </div>
          </button>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-white text-black py-3 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
          >
            {initialData ? "Save Changes" : "Create Category"}
          </button>
        </form>
      </div>

      {/* Products sub-modal */}
      {showProducts && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
          <div className="bg-[#111] border border-gray-800 rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col text-white shadow-2xl">

            {/* Sub-modal header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-800 shrink-0">
              <div>
                <h2 className="text-lg font-semibold">Assign Products</h2>
                <p className="text-xs text-gray-500 mt-0.5">{selectedProducts.length} selected</p>
              </div>
              <button
                onClick={() => setShowProducts(false)}
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white cursor-pointer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Product list */}
            <div className="overflow-y-auto flex-1 p-4 space-y-2">
              {products.map((product) => (
                <label
                  key={product.id}
                  className={`flex items-center gap-4 p-3 rounded-xl border cursor-pointer transition-all cursor-pointer ${
                    selectedProducts.includes(product.id)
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
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium shrink-0 ${
                    product.status === "ACTIVE"
                      ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                      : "bg-gray-800 text-gray-400"
                  }`}>
                    {product.status}
                  </span>
                </label>
              ))}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-gray-800 shrink-0">
              <button
                onClick={() => setShowProducts(false)}
                className="w-full bg-white text-black py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}


