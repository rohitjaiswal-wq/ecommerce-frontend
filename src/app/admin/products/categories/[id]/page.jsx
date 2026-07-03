"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { getCategoryById } from "@/services/category.service"

export default function CategoryDetailPage() {
  const router = useRouter()
  const { id } = useParams()
  const [category, setCategory] = useState(null)

  const fetchCategory = async () => {
    try {
      const response = await getCategoryById(id)
      setCategory(response.category)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    if (id) fetchCategory()
  }, [id])

  if (!category) {
    return (
      <div className="text-white space-y-4 animate-pulse">
        <div className="h-6 bg-[#111] rounded-full w-48" />
        <div className="grid grid-cols-3 gap-5">
          <div className="aspect-square bg-[#111] rounded-2xl" />
          <div className="col-span-2 bg-[#111] rounded-2xl h-48" />
        </div>
        <div className="h-48 bg-[#111] rounded-2xl" />
      </div>
    )
  }

  const statusBadge = (s) => {
    if (s === "ACTIVE") return "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
    if (s === "DRAFT") return "bg-amber-500/15 text-amber-400 border border-amber-500/20"
    if (s === "ARCHIVED") return "bg-red-500/15 text-red-400 border border-red-500/20"
    return "bg-gray-800 text-gray-400"
  }

  return (
    <div className="text-white">

      {/* Back + header */}
      <div className="mb-8">
        <button
          onClick={() => router.push("/admin/products/categories")}
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-white transition-colors mb-3"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to Categories
        </button>
        <p className="text-xs text-gray-500 uppercase tracking-[3px] font-medium mb-1">Admin / Categories</p>
        <h1 className="text-2xl font-bold text-white">{category.name}</h1>
      </div>

      {/* Top section: image + info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">

        {/* Image */}
        <div className="lg:col-span-1">
          <div className="aspect-square rounded-2xl overflow-hidden bg-[#111] border border-gray-800/60">
            {category.image ? (
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-gray-700 gap-2">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="M21 15l-5-5L5 21" />
                </svg>
                <span className="text-xs">No Image</span>
              </div>
            )}
          </div>
        </div>

        {/* Info card */}
        <div className="lg:col-span-2 bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">
          <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-800/60">
            <div className="w-7 h-7 bg-[#0d0d0d] border border-gray-800 rounded-lg flex items-center justify-center shrink-0">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-gray-500">
                <path d="M4 6h16M4 12h16M4 18h7" />
              </svg>
            </div>
            <h2 className="text-sm font-semibold text-white">Category Information</h2>
          </div>

          <div className="p-6 space-y-0">
            {[
              { label: "Name", value: category.name },
              { label: "Slug", value: `/${category.slug}`, mono: true },
              { label: "Products", value: `${category.products.length} assigned` },
              { label: "Children", value: `${category.children.length} subcategories` },
            ].map(row => (
              <div key={row.label} className="flex items-center justify-between py-3 border-b border-gray-800/40 last:border-0">
                <span className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider">{row.label}</span>
                <span className={`text-xs font-medium text-gray-300 ${row.mono ? "font-mono" : ""}`}>{row.value}</span>
              </div>
            ))}

            {category.description && (
              <div className="pt-4 mt-2 border-t border-gray-800/40">
                <p className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider mb-2">Description</p>
                <p className="text-sm text-gray-400 leading-relaxed">{category.description}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stat pills */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div className="bg-gradient-to-br from-indigo-500/10 to-indigo-500/5 border border-indigo-500/20 rounded-2xl p-5">
          <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Total Products</p>
          <p className="text-3xl font-black text-white">{category.products.length}</p>
        </div>
        <div className="bg-gradient-to-br from-violet-500/10 to-violet-500/5 border border-violet-500/20 rounded-2xl p-5">
          <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Subcategories</p>
          <p className="text-3xl font-black text-white">{category.children.length}</p>
        </div>
      </div>

      {/* Products table */}
      <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800/60">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-[#0d0d0d] border border-gray-800 rounded-lg flex items-center justify-center shrink-0">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-gray-500">
                <path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
              </svg>
            </div>
            <h2 className="text-sm font-semibold text-white">Products</h2>
          </div>
          <span className="text-[10px] text-gray-600 bg-gray-800 px-2 py-0.5 rounded-full">
            {category.products.length} items
          </span>
        </div>

        {/* Table header */}
        {category.products.length > 0 && (
          <div className="grid grid-cols-[0.4fr_2fr_1fr_0.8fr] gap-4 px-6 py-3 border-b border-gray-800/60">
            {["Image", "Title", "SKU", "Status"].map(h => (
              <p key={h} className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider">{h}</p>
            ))}
          </div>
        )}

        {/* Rows */}
        {category.products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-12 h-12 bg-[#0d0d0d] border border-dashed border-gray-800 rounded-2xl flex items-center justify-center mb-4">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-700">
                <path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
              </svg>
            </div>
            <p className="text-sm text-gray-500">No products assigned to this category</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-800/40">
            {category.products.map((item) => (
              <div
                key={item.product.id}
                onClick={() => router.push(`/admin/products/${item.product.id}`)}
                className="group grid grid-cols-[0.4fr_2fr_1fr_0.8fr] gap-4 px-6 py-4 hover:bg-white/5 cursor-pointer transition-colors items-center"
              >
                {/* Image */}
                <div className="w-10 h-10 rounded-xl overflow-hidden bg-[#0d0d0d] border border-gray-800 shrink-0">
                  <img
                    src={item.product.thumbnail || "https://placehold.co/60/111/222?text=?"}
                    alt={item.product.title}
                    className="w-full h-full object-cover"
                    onError={e => e.target.src = "https://placehold.co/60/111/222?text=?"}
                  />
                </div>

                {/* Title */}
                <p className="text-sm font-medium text-white truncate group-hover:text-indigo-300 transition-colors">
                  {item.product.title}
                </p>

                {/* SKU */}
                <p className="text-xs font-mono text-gray-500 truncate">{item.product.sku || "—"}</p>

                {/* Status */}
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full ${statusBadge(item.product.status)}`}>
                    {item.product.status}
                  </span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                    className="text-gray-700 group-hover:text-gray-500 group-hover:translate-x-0.5 transition-all">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  )
}