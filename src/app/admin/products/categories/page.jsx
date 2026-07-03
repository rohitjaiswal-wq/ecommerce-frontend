"use client"

import { useEffect, useState } from "react"
import Cookies from "js-cookie"
import { getCategories, deleteCategory } from "@/services/category.service"
import CategoryModal from "@/components/admin/categories/CategoryModal"
import CategoryActions from "@/components/admin/categories/CategoryActions"
import AssignProductsModal from "@/components/admin/categories/AssignProductsModal"
import { useRouter } from "next/navigation"
export default function CategoriesPage() {
  const [categories, setCategories] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false)
  const [selectedCategoryForProducts, setSelectedCategoryForProducts] = useState(null)

  const token = Cookies.get("token")
  const router = useRouter()
  const fetchCategories = async () => {
    try {
      const res = await getCategories()
      setCategories(res.categories || [])
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  const handleDelete = async (id) => {
    try {
      await deleteCategory(id, token)
      fetchCategories()
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="text-white">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Categories</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your product categories</p>
        </div>
        <button
          onClick={() => {
            setSelectedCategory(null)
            setIsModalOpen(true)
          }}
          className="flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 5v14M5 12h14" />
          </svg>
          New Category
        </button>
      </div>

      {/* Stats bar */}
      <div className="flex items-center gap-4 mb-8 p-4 bg-[#111] border border-gray-800 rounded-2xl">
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <div className="w-2 h-2 bg-indigo-400 rounded-full" />
          <span>{categories.length} total categories</span>
        </div>
        <div className="w-px h-4 bg-gray-800" />
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <div className="w-2 h-2 bg-emerald-400 rounded-full" />
          <span>{categories.reduce((acc, c) => acc + (c.products?.length || 0), 0)} products assigned</span>
        </div>
      </div>

      {/* Grid — rendered ONCE */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {categories.map((category) => (
          <div
            key={category.id}
            onClick={() =>
              router.push(
                `/admin/products/categories/${category.id}`
              )
            }
            className="group bg-[#111] border border-gray-800 rounded-2xl overflow-hidden hover:border-gray-700 transition-all duration-200 cursor-pointer"
          >
            {/* Image */}
            <div className="relative h-44 bg-[#0a0a0a] overflow-hidden">
              <img
                src={category.image || "https://placehold.co/600x400/111/333?text=No+Image"}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Actions overlay */}
              <div className="absolute top-3 right-3">
                <CategoryActions
                  onEdit={() => {
                    setSelectedCategory(category)
                    setIsModalOpen(true)
                  }}
                  onDelete={() => handleDelete(category.id)}
                />
              </div>

              {/* Product count badge */}
              <div className="absolute bottom-3 left-3">
                <span className="text-xs bg-black/70 backdrop-blur-sm text-gray-300 px-2.5 py-1 rounded-full border border-white/10">
                  {category.products?.length || 0} products
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              <div className="mb-3">
                <h2 className="text-base font-semibold text-white truncate">{category.name}</h2>
                <p className="text-xs text-gray-500 mt-0.5">/{category.slug}</p>
              </div>

              <p className="text-sm text-gray-400 line-clamp-2 mb-4 min-h-[40px]">
                {category.description || "No description provided"}
              </p>

              {/* Stats row */}
              <div className="flex items-center gap-4 mb-4 py-3 border-t border-gray-800">
                <div>
                  <p className="text-xs text-gray-600 mb-0.5">Products</p>
                  <p className="text-sm font-semibold text-white">{category.products?.length || 0}</p>
                </div>
                <div className="w-px h-6 bg-gray-800" />
                <div>
                  <p className="text-xs text-gray-600 mb-0.5">Children</p>
                  <p className="text-sm font-semibold text-white">{category.children?.length || 0}</p>
                </div>
              </div>

              {/* Mini product list */}
              {category.products?.length > 0 ? (
                <div className="space-y-1.5 mb-4">
                  {category.products.slice(0, 2).map((item) => (
                    <div
                      key={`${item.productId}-${item.categoryId}`}
                      className="flex items-center justify-between bg-black/50 border border-gray-800 rounded-lg px-3 py-2"
                    >
                      <p className="text-xs text-gray-300 truncate max-w-[60%]">
                        {item.product?.title || "Untitled Product"}
                      </p>

                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-medium border ${item.product?.status === "ACTIVE"
                            ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/20"
                            : item.product?.status === "DRAFT"
                              ? "bg-amber-500/15 text-amber-400 border-amber-500/20"
                              : item.product?.status === "ARCHIVED"
                                ? "bg-red-500/15 text-red-400 border-red-500/20"
                                : "bg-gray-800 text-gray-400 border-gray-700"
                          }`}
                      >
                        {item.product?.status}
                      </span>
                    </div>
                  ))}
                  {category.products.length > 2 && (
                    <p className="text-xs text-gray-600 text-center pt-1">
                      +{category.products.length - 2} more
                    </p>
                  )}
                </div>
              ) : (
                <div className="border border-dashed border-gray-800 rounded-xl p-3 text-center mb-4">
                  <p className="text-xs text-gray-600">No products assigned</p>
                </div>
              )}

              {/* Browse button */}
              <button
                onClick={(e) => {

                  e.stopPropagation();

                  setSelectedCategoryForProducts(category);

                  setIsAssignModalOpen(true);

                }}
                className="w-full bg-white/5 hover:bg-white/10 border border-gray-700 hover:border-gray-600 text-white text-sm py-2.5 rounded-xl font-medium transition-all duration-200 cursor-pointer"
              >
                Manage Products
              </button>
            </div>
          </div>
        ))}

        {/* Empty state */}
        {categories.length === 0 && (
          <div className="col-span-3 flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 bg-gray-800/50 rounded-2xl flex items-center justify-center mb-4">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-600">
                <path d="M4 6h16M4 12h16M4 18h7" />
              </svg>
            </div>
            <p className="text-gray-400 font-medium mb-1">No categories yet</p>
            <p className="text-sm text-gray-600">Create your first category to get started</p>
          </div>
        )}
      </div>

      <CategoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialData={selectedCategory}
        refreshCategories={fetchCategories}
      />

      <AssignProductsModal
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        category={selectedCategoryForProducts}
        refreshCategories={fetchCategories}
      />
    </div>
  )
}



