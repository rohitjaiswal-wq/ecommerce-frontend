"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { getProducts } from "@/services/store-product.service"
import { addToWishlist, removeWishlist, getWishlist } from "@/services/wishlist.service"
// ─── Skeleton Card ────────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden animate-pulse">
      <div className="aspect-[4/3] bg-gray-800/60" />
      <div className="p-4 space-y-2">
        <div className="h-3.5 bg-gray-800 rounded-full w-3/4" />
        <div className="h-3 bg-gray-800/60 rounded-full w-1/2" />
        <div className="h-4 bg-gray-800 rounded-full w-1/3 mt-3" />
      </div>
    </div>
  )
}

// ─── Product Card ─────────────────────────────────────────────────────────────
function ProductCard({ product, wishlistIds,

  toggleWishlist }) {
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden hover:border-gray-600 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50">

        {/* Image */}
        <div className="relative aspect-[4/3] bg-[#0d0d0d] overflow-hidden">
          {product.thumbnail ? (
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-gray-700">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="M21 15l-5-5L5 21" />
              </svg>
              <span className="text-xs">No Image</span>
            </div>
          )}
          <button

            onClick={(e) =>

              toggleWishlist(
                e,
                product.id
              )

            }

            className="
    absolute
    top-3
    right-3
    z-20
    w-10
    h-10
    rounded-full
    bg-black/70
    backdrop-blur
    border
    border-gray-700
    flex
    items-center
    justify-center
    hover:scale-110
    transition-all
    cursor-pointer
  "
          >

            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill={
                wishlistIds?.includes(
                  product.id
                )
                  ? "currentColor"
                  : "none"
              }
              stroke="currentColor"
              strokeWidth="2"
              className={
                wishlistIds?.includes(
                  product.id
                )
                  ? "text-red-500"
                  : "text-white"
              }
            >

              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />

            </svg>

          </button>
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Quick view badge */}
          <div className="absolute bottom-3 left-0 right-0 flex justify-center translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <span className="bg-white text-black text-xs font-semibold px-4 py-1.5 rounded-full shadow-lg">
              Quick View
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="text-sm font-medium text-white truncate leading-snug mb-1">
            {product.title}
          </h3>
          <p className="text-xs text-gray-500 truncate mb-3">{product.slug}</p>
          <div className="flex items-center justify-between">
            <span className="text-base font-bold text-white">₹{product.displayPrice}</span>
            <div className="w-7 h-7 bg-white/5 hover:bg-white/15 border border-gray-700 rounded-lg flex items-center justify-center transition-colors">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [pagination, setPagination] = useState(null)
  const [loading, setLoading] = useState(true)
  const [wishlistIds, setWishlistIds] = useState([])
  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await getProducts(search, page)
      console.log(response)
      setProducts(response.products)
      setPagination(response.pagination)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }
  const fetchWishlist =
    async () => {

      try {

        const response =
          await getWishlist()

        setWishlistIds(

          response.wishlist.map(
            (item) =>
              item.product.id
          )

        )

      } catch (error) {

        console.log(error)

      }
    }
  const toggleWishlist =
    async (
      e,
      productId
    ) => {

      e.preventDefault()

      try {

        if (

          wishlistIds.includes(
            productId
          )

        ) {

          await removeWishlist(
            productId
          )

          setWishlistIds(

            wishlistIds.filter(
              (id) =>
                id !== productId
            )

          )

        } else {

          await addToWishlist(
            productId
          )

          setWishlistIds([

            ...wishlistIds,

            productId

          ])
        }

      } catch (error) {

        console.log(error)

      }
    }
  useEffect(() => { setPage(1) }, [search])
  useEffect(() => {
    fetchProducts()
    fetchWishlist()
  }, [search, page])

  const totalResults = pagination?.totalItems ?? products.length

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* ── Page header ─────────────────────────────────────────────── */}
        <div className="mb-10">
          <p className="text-xs text-gray-500 uppercase tracking-[3px] font-medium mb-2">Store</p>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <h1 className="text-3xl font-bold text-white">All Products</h1>
            {!loading && (
              <p className="text-sm text-gray-500">
                {totalResults > 0 ? `${totalResults} products` : "No products found"}
              </p>
            )}
          </div>
        </div>

        {/* ── Search bar ──────────────────────────────────────────────── */}
        <div className="relative mb-10">
          <div className="flex items-center gap-3 bg-[#111] border border-gray-800 focus-within:border-gray-600 focus-within:ring-2 focus-within:ring-gray-700/50 rounded-2xl px-5 py-1 transition-all">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-600 shrink-0">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search products by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-transparent py-3.5 text-sm text-white placeholder:text-gray-600 outline-none"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="text-gray-600 hover:text-white transition-colors p-1"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* ── Grid ────────────────────────────────────────────────────── */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-16 h-16 bg-[#111] border border-gray-800 rounded-2xl flex items-center justify-center mb-5">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-600">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </div>
            <p className="text-white font-semibold mb-1">No products found</p>
            <p className="text-sm text-gray-500 mb-5">Try adjusting your search</p>
            <button
              onClick={() => setSearch("")}
              className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                wishlistIds={
                  wishlistIds
                }
                toggleWishlist={
                  toggleWishlist
                }
              />
            ))}
          </div>
        )}

        {/* ── Pagination ──────────────────────────────────────────────── */}
        {pagination && pagination.totalPages > 1 && (
          <div className="flex items-center justify-center gap-3 mt-14">

            {/* Prev */}
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="flex items-center gap-2 px-4 py-2.5 bg-[#111] border border-gray-800 hover:border-gray-600 hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-gray-800 disabled:hover:bg-transparent rounded-xl text-sm text-gray-300 transition-all cursor-pointer"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Prev
            </button>

            {/* Page numbers */}
            <div className="flex items-center gap-1">
              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
                .filter((p) => p === 1 || p === pagination.totalPages || Math.abs(p - page) <= 1)
                .reduce((acc, p, idx, arr) => {
                  if (idx > 0 && p - arr[idx - 1] > 1) acc.push("…")
                  acc.push(p)
                  return acc
                }, [])
                .map((p, i) =>
                  p === "…" ? (
                    <span key={`ellipsis-${i}`} className="w-9 text-center text-gray-600 text-sm">…</span>
                  ) : (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-9 h-9 rounded-xl text-sm font-medium transition-all cursor-pointer ${p === page
                        ? "bg-white text-black"
                        : "bg-[#111] border border-gray-800 hover:border-gray-600 text-gray-400 hover:text-white"
                        }`}
                    >
                      {p}
                    </button>
                  )
                )}
            </div>

            {/* Next */}
            <button
              disabled={page === pagination.totalPages}
              onClick={() => setPage(page + 1)}
              className="flex items-center gap-2 px-4 py-2.5 bg-[#111] border border-gray-800 hover:border-gray-600 hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-gray-800 disabled:hover:bg-transparent rounded-xl text-sm text-gray-300 transition-all cursor-pointer"
            >
              Next
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>

          </div>
        )}

        {/* Page indicator */}
        {pagination && pagination.totalPages > 1 && (
          <p className="text-center text-xs text-gray-600 mt-4">
            Page {page} of {pagination.totalPages}
          </p>
        )}

      </div>
    </div>
  )
}


