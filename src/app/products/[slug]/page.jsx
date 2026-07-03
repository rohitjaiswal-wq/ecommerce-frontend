"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { getProductBySlug } from "@/services/store-product.service"
import { addToCart } from "@/services/cart.service"
import { useDispatch } from "react-redux"
import { fetchCart } from "@/redux/slices/cartSlice"
import toast from "react-hot-toast"
import { getProductReviews, createReview, updateReview, deleteReview, canReviewProduct } from "@/services/review.service"
import { addToWishlist, removeWishlist, checkWishlist } from "@/services/wishlist.service"
import { getRelatedProducts } from "@/services/product.service"
import RelatedProducts from "@/components/store/RelatedProducts"
// ─── Loading Skeleton ─────────────────────────────────────────────────────────
function ProductSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-pulse">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
        <div className="aspect-square bg-[#111] rounded-3xl" />
        <div className="space-y-5 pt-4">
          <div className="h-3 bg-[#111] rounded-full w-24" />
          <div className="h-8 bg-[#111] rounded-full w-3/4" />
          <div className="h-10 bg-[#111] rounded-full w-1/3" />
          <div className="space-y-2 pt-4">
            <div className="h-3 bg-[#111] rounded-full w-full" />
            <div className="h-3 bg-[#111] rounded-full w-5/6" />
            <div className="h-3 bg-[#111] rounded-full w-4/6" />
          </div>
          <div className="h-14 bg-[#111] rounded-2xl w-full mt-8" />
        </div>
      </div>
    </div>
  )
}

export default function ProductPage() {
  const dispatch = useDispatch()
  const params = useParams()
  const [selectedOptions, setSelectedOptions] = useState({})
  const [selectedVariant, setSelectedVariant] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [adding, setAdding] = useState(false)
  const slug = params.slug
  const [product, setProduct] = useState(null)
  const [relatedProducts, setRelatedProducts] = useState([])
  const [currentImage, setCurrentImage] = useState(0)
  const [reviews, setReviews] = useState([])
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState("")
  const [editingReviewId, setEditingReviewId] = useState(null)
  const [showEditModal, setShowEditModal] = useState(false)
  const [canReview, setCanReview] = useState(false)
  const [loadingReviews, setLoadingReviews] = useState(false)
  const [user, setUser] = useState(null)
  const [inWishlist, setInWishlist] = useState(false)
  const [wishlistLoading, setWishlistLoading] = useState(false)
  const fetchProduct = async () => {
    try {
      const response = await getProductBySlug(slug)
      setProduct(response.product)
      console.log("Product:", response.product)
      console.log("Product ID:", response.product.id)
      const relatedResponse =
        await getRelatedProducts(
          response.product.id
        )

      setRelatedProducts(

        relatedResponse.products || []
      )
      console.log(
        "API Products:",
        relatedResponse.products
      )
      console.log("the resposne fof ", response.product)
    } catch (error) {
      console.log(error)
    }
  }
  const checkReviewPermission =
    async () => {

      try {

        const response =

          await canReviewProduct(
            product.id
          )

        setCanReview(
          response.canReview
        )

      } catch (error) {

        console.log(error)
      }
    }
  const fetchReviews =
    async () => {

      try {

        setLoadingReviews(true)

        const response =

          await getProductReviews(
            product.id
          )

        setReviews(
          response.reviews || []
        )

      } catch (error) {

        console.log(error)

      } finally {

        setLoadingReviews(false)
      }
    }
  const checkWishlistStatus =
    async () => {

      try {

        const token =
          document.cookie
            .includes("token=")

        if (!token) return

        const response =

          await checkWishlist(
            product.id
          )

        setInWishlist(
          response.inWishlist
        )

      } catch (error) {

        console.log(error)
      }
    }
  useEffect(() => {

    if (product?.id) {

      fetchReviews()
      checkReviewPermission()
      checkWishlistStatus()
    }

  }, [product?.id])
  useEffect(() => {

    const storedUser =
      localStorage.getItem(
        "user"
      )

    if (storedUser) {

      setUser(
        JSON.parse(
          storedUser
        )
      )
    }

  }, [])
  const currentUserId =
    user?.id
  const myReview =
    reviews.find(
      (review) =>
        review.userId ===
        currentUserId
    )
  const handleReviewSubmit =
    async () => {

      try {

        if (editingReviewId) {

          await updateReview(

            editingReviewId,

            {

              rating,

              comment

            }
          )

          toast.success(
            "Review updated"
          )

          setEditingReviewId(
            null
          )
          setShowEditModal(
            false
          )

        } else {

          await createReview({

            productId:
              product.id,

            rating,

            comment

          })

          toast.success(
            "Review submitted"
          )
        }

        setRating(5)

        setComment("")

        fetchReviews()

      } catch (error) {

        toast.error(

          error.response?.data
            ?.message ||

          "Something went wrong"
        )
      }
    }
  const handleDeleteReview =
    async (reviewId) => {

      try {

        await deleteReview(
          reviewId
        )
        setEditingReviewId(
          null
        )

        setRating(0)

        setComment("")

        toast.success(
          "Review deleted"
        )

        fetchReviews()

      } catch (error) {

        toast.error(
          "Delete failed"
        )
      }
    }
  const handleWishlist =
    async () => {

      try {

        setWishlistLoading(
          true
        )

        if (inWishlist) {

          await removeWishlist(
            product.id
          )

          setInWishlist(
            false
          )

          toast.success(
            "Removed from wishlist"
          )

        } else {

          await addToWishlist(
            product.id
          )

          setInWishlist(
            true
          )

          toast.success(
            "Added to wishlist"
          )
        }

      } catch (error) {

        toast.error(
          error.response?.data?.message ||
          "Something went wrong"
        )

      } finally {

        setWishlistLoading(
          false
        )
      }
    }

  const startEdit =
    (review) => {

      setEditingReviewId(
        review.id
      )

      setRating(
        review.rating
      )

      setComment(
        review.comment
      )
    }

useEffect(() => {

  if (!product?.variants?.length) return

  const defaultVariant =
    product.variants.find(
      (v) => v.isDefault
    ) || product.variants[0]

  setSelectedVariant(defaultVariant)

  const defaultOptions = {}

  defaultVariant.values.forEach((item) => {

    defaultOptions[
      item.optionValue.option.name
    ] = item.optionValue.value

  })

  setSelectedOptions(defaultOptions)

}, [product])

  useEffect(() => {
    if (slug) fetchProduct()
  }, [slug])
  useEffect(() => {
    if (!product?.images?.length) return

    const interval = setInterval(() => {
      setCurrentImage(
        (prev) => (prev + 1) % product.images.length
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [product])
  if (!product) return <ProductSkeleton />

  const handleOptionSelect = (optionName, value) => {
    const updatedOptions = { ...selectedOptions, [optionName]: value }
    setSelectedOptions(updatedOptions)
    const matchedVariant = product.variants.find((variant) => {
      const variantValues = variant.values.map((item) => ({
        option: item.optionValue.option.name,
        value: item.optionValue.value,
      }))
      return variantValues.every((item) => updatedOptions[item.option] === item.value)
    })
    if (matchedVariant) setSelectedVariant(matchedVariant)
  }

  const handleAddToCart = async () => {
    try {
      setAdding(true)
      await addToCart({ productId: product.id, variantId: selectedVariant?.id, quantity })
      dispatch(fetchCart())
      alert("Added to cart")
    } catch (error) {
      console.log(error)
      alert("Failed to add cart")
    } finally {
      setAdding(false)
    }
  }

  const displayPrice = selectedVariant ? selectedVariant.price : product.price
  const displayStock =
    selectedVariant
      ? selectedVariant.inventories?.reduce(
        (total, inventory) =>
          total +
          (
            inventory.onHand -
            inventory.reserved -
            inventory.damaged -
            inventory.returnPending
          ),
        0
      ) || 0
      : product.stock
  const inStock = displayStock > 0

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-600 mb-10">
          <a href="/" className="hover:text-gray-400 transition-colors">Home</a>
          <span>/</span>
          <a href="/products" className="hover:text-gray-400 transition-colors">Products</a>
          <span>/</span>
          <span className="text-gray-400 truncate max-w-[200px]">{product.title}</span>
        </div>

        {/* ── Main layout ─────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">

          {/* ── LEFT: Image ─────────────────────────────────────────── */}
          <div className="sticky top-24">
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-[#111] border border-gray-800/60">
              {(product.images?.length || product.thumbnail) ? (
                <img
                  src={
                    product.images?.[currentImage]?.url ||
                    product.thumbnail
                  }
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-gray-700">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="M21 15l-5-5L5 21" />
                  </svg>
                  <span className="text-sm">No Image Available</span>
                </div>
              )}

              {/* Stock badge */}
              {/* <div className="absolute top-4 left-4">
                <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${inStock
                  ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                  : "bg-red-500/15 text-red-400 border border-red-500/20"
                  }`}>
                  {inStock ? "In Stock" : "Out of Stock"}
                </span>
              </div> */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">

                <span
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full ${inStock
                    ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                    : "bg-red-500/15 text-red-400 border border-red-500/20"
                    }`}
                >
                  {inStock ? "In Stock" : "Out of Stock"}
                </span>

                <button
                  onClick={handleWishlist}
                  className="w-10 h-10 rounded-full bg-black/60 backdrop-blur border border-gray-700 flex items-center justify-center"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill={inWishlist ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="2"
                    className={
                      inWishlist
                        ? "text-red-500"
                        : "text-white"
                    }
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>

              </div>

            </div>
            {/* Dots Navigation */}
            {product.images?.length > 1 && (
              <div className="flex justify-center gap-2 mt-4">
                {product.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImage(index)}
                    className={`w-3 h-3 rounded-full transition-all ${currentImage === index
                      ? "bg-white"
                      : "bg-gray-600"
                      }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* ── RIGHT: Info ─────────────────────────────────────────── */}
          <div className="space-y-6">

            {/* Category */}
            {product.category?.name && (
              <span className="inline-block text-xs font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1.5 rounded-full">
                {product.category.name}
              </span>
            )}

            {/* Title */}
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-white leading-tight">{product.title}</h1>
              {selectedVariant?.sku && (
                <p className="text-xs text-gray-600 mt-2">SKU: {selectedVariant.sku}</p>
              )}
            </div>

            {/* Price + Stock */}
            <div className="flex items-end gap-4">
              <span className="text-4xl font-black text-white">₹{displayPrice}</span>
              <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-1">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
                {displayStock} left
              </div>
            </div>

            {/* Short description */}
            {product.shortDescription && (
              <p className="text-sm text-gray-400 leading-relaxed border-t border-gray-800/60 pt-5">
                {product.shortDescription}
              </p>
            )}

            {/* Options */}
            {product.options?.map((option) => (
              <div key={option.id} className="border-t border-gray-800/60 pt-5">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                  {option.name}
                  {selectedOptions[option.name] && (
                    <span className="ml-2 text-white normal-case tracking-normal font-medium">
                      — {selectedOptions[option.name]}
                    </span>
                  )}
                </h3>
                <div className="flex gap-2 flex-wrap">
                  {option.values?.map((value) => {
                    const active = selectedOptions[option.name] === value.value
                    return (
                      <button
                        key={value.id}
                        onClick={() => handleOptionSelect(option.name, value.value)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${active
                          ? "bg-white text-black border-white"
                          : "bg-[#111] text-gray-300 border-gray-700 hover:border-gray-500 hover:text-white"
                          }`}
                      >
                        {value.value}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}

            {/* Quantity */}
            <div className="border-t border-gray-800/60 pt-5">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Quantity</h3>
              <div className="flex items-center gap-3">
                <div className="flex items-center bg-[#111] border border-gray-800 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-11 h-11 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-colors text-lg cursor-pointer"
                  >
                    −
                  </button>
                  <span className="w-12 text-center text-sm font-semibold text-white">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(selectedVariant ? selectedVariant.stock : product.stock, quantity + 1))}
                    className="w-11 h-11 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-colors text-lg cursor-pointer"
                  >
                    +
                  </button>
                </div>
                <span className="text-xs text-gray-600">Max {displayStock} units</span>
              </div>
            </div>

            {/* Add to cart */}
            <div className="pt-2 space-y-3">
              <button
                onClick={handleAddToCart}
                disabled={adding || !inStock}
                className="w-full flex items-center justify-center gap-3 bg-white text-black py-4 rounded-2xl font-semibold text-sm hover:bg-gray-100 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-white/10 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
              >
                {adding ? (
                  <>
                    <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                    Adding...
                  </>
                ) : (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <path d="M16 10a4 4 0 0 1-8 0" />
                    </svg>
                    {inStock ? "Add to Cart" : "Out of Stock"}
                  </>
                )}
              </button>

            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0 1 12 2.944a11.955 11.955 0 0 1-8.618 3.04A12.02 12.02 0 0 0 3 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", label: "Secure Payment" },
                { icon: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-8 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z", label: "Easy Returns" },
                { icon: "M5 8h14M5 8a2 2 0 1 0 0-4h14a2 2 0 1 0 0 4M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8m-9 4h4", label: "Fast Shipping" },
              ].map((b) => (
                <div key={b.label} className="flex flex-col items-center gap-2 bg-[#111] border border-gray-800/60 rounded-xl p-3 text-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-500">
                    <path d={b.icon} />
                  </svg>
                  <span className="text-[10px] text-gray-500 font-medium leading-tight">{b.label}</span>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* ── Description ─────────────────────────────────────────────── */}
        {product.description && (
          <div className="mt-20 border-t border-gray-800/60 pt-14">
            <p className="text-xs text-gray-500 uppercase tracking-[3px] font-medium mb-3">Details</p>
            <h2 className="text-2xl font-bold text-white mb-6">Description</h2>
            <p className="text-gray-400 leading-relaxed max-w-3xl text-sm">{product.description}</p>
          </div>
        )}

        {/* ── Attributes ──────────────────────────────────────────────── */}
        {(product.weight || product.length || product.width || product.height) && (
          <div className="mt-16 border-t border-gray-800/60 pt-14">
            <p className="text-xs text-gray-500 uppercase tracking-[3px] font-medium mb-3">Specifications</p>
            <h2 className="text-2xl font-bold text-white mb-8">Attributes</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Weight", value: product.weight, unit: "kg" },
                { label: "Length", value: product.length, unit: "cm" },
                { label: "Width", value: product.width, unit: "cm" },
                { label: "Height", value: product.height, unit: "cm" },
              ].map((attr) => attr.value ? (
                <div key={attr.label} className="bg-[#111] border border-gray-800/60 rounded-2xl p-5">
                  <p className="text-xs text-gray-600 uppercase tracking-wider mb-2">{attr.label}</p>
                  <p className="text-lg font-bold text-white">{attr.value}
                    <span className="text-sm font-normal text-gray-500 ml-1">{attr.unit}</span>
                  </p>
                </div>
              ) : null)}
            </div>
          </div>
        )}

        <div className="mt-20 border-t border-gray-800/60 pt-14">
          <p className="text-xs text-gray-500 uppercase tracking-[3px] font-medium mb-3">Social Proof</p>

          {/* Header row */}
          <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
            <div>
              <h2 className="text-2xl font-bold text-white">Customer Reviews</h2>
              {reviews.length > 0 && (
                <div className="flex items-center gap-2 mt-2">
                  {/* Average stars */}
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map(s => {
                      const avg = reviews.reduce((a, r) => a + r.rating, 0) / reviews.length
                      return (
                        <svg key={s} width="14" height="14" viewBox="0 0 24 24"
                          fill={s <= Math.round(avg) ? "#facc15" : "none"}
                          stroke="#facc15" strokeWidth="1.5">
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      )
                    })}
                  </div>
                  <span className="text-sm font-semibold text-white">
                    {(reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1)}
                  </span>
                  <span className="text-xs text-gray-500">({reviews.length} {reviews.length === 1 ? "review" : "reviews"})</span>
                </div>
              )}
            </div>
          </div>

          {/* ── Auto-scrolling review slider ── */}
          {reviews.length > 0 ? (
            <div className="relative overflow-hidden">
              {/* Gradient fade left */}
              <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
              {/* Gradient fade right */}
              <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none" />

              {/* Scrolling track — duplicated for seamless loop */}
              <div
                className="flex gap-4 ml-5"
                style={{
                  animation: reviews.length > 2
                    ? `reviewScroll ${reviews.length * 4}s linear infinite`
                    : "none",
                  width: reviews.length > 2 ? "max-content" : "100%",
                }}
              >
                {/* Original + duplicate for seamless loop */}
                {[...reviews, ...(reviews.length > 2 ? reviews : [])].map((review, idx) => (
                  <div
                    key={`${review.id}-${idx}`}
                    className="bg-[#111] border border-gray-800/60 rounded-2xl p-5 flex-shrink-0 w-80"
                  >
                    {/* Top row */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
                          {review.user?.name?.[0]?.toUpperCase() || "?"}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white leading-tight">{review.user?.name}</p>
                          <p className="text-[10px] text-gray-600 mt-0.5">
                            {review.createdAt ? new Date(review.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : ""}
                          </p>
                        </div>
                      </div>
                      {/* Stars */}
                      <div className="flex items-center gap-0.5 shrink-0">
                        {[1, 2, 3, 4, 5].map(s => (
                          <svg key={s} width="11" height="11" viewBox="0 0 24 24"
                            fill={s <= review.rating ? "#facc15" : "none"}
                            stroke="#facc15" strokeWidth="1.5">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                          </svg>
                        ))}
                      </div>
                    </div>

                    {/* Comment */}
                    <p className="text-sm text-gray-400 leading-relaxed line-clamp-3">{review.comment}</p>

                    {/* Edit / Delete — only for own review */}
                    {review.userId === currentUserId && (
                      <div className="flex gap-2 mt-4 pt-3 border-t border-gray-800/60">
                        <button
                          onClick={() => { startEdit(review); setShowEditModal(true) }}
                          className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/15 border border-indigo-500/20 px-3 py-1.5 rounded-lg transition-all"
                        >
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteReview(review.id)}
                          className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/15 border border-red-500/20 px-3 py-1.5 rounded-lg transition-all"
                        >
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                          </svg>
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Keyframe animation injected inline */}
              <style jsx>{`
        @keyframes reviewScroll {
          0%   { transform: translateX(0) }
          100% { transform: translateX(-50%) }
        }
      `}</style>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-14 bg-[#111] border border-dashed border-gray-800 rounded-2xl text-center">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-gray-700 mb-3">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              <p className="text-sm text-gray-500 font-medium">No reviews yet</p>
              <p className="text-xs text-gray-600 mt-1">Be the first to review this product</p>
            </div>
          )}
        </div>

        {/* ── Write Review form ────────────────────────────────────────────── */}
        {canReview && !myReview && (
          <div className="mt-10 bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-800/60">
              <h3 className="text-sm font-semibold text-white">Write a Review</h3>
              <p className="text-xs text-gray-500 mt-0.5">Share your experience with this product</p>
            </div>

            <div className="p-6 space-y-5">
              {/* Star rating picker */}
              <div>
                <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-3">Your Rating</label>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button key={star} type="button" onClick={() => setRating(star)} className="transition-transform hover:scale-110">
                      <svg width="32" height="32" viewBox="0 0 24 24"
                        fill={star <= rating ? "#facc15" : "none"}
                        stroke={star <= rating ? "#facc15" : "#4b5563"}
                        strokeWidth="1.5" className="transition-all">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    </button>
                  ))}
                  {rating > 0 && (
                    <span className="ml-2 text-xs text-gray-500">
                      {["", "Terrible", "Poor", "Average", "Good", "Excellent"][rating]}
                    </span>
                  )}
                </div>
              </div>

              {/* Comment */}
              <div>
                <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Your Review</label>
                <textarea
                  value={comment}
                  onChange={e => setComment(e.target.value)}
                  rows={4}
                  placeholder="What did you like or dislike? How was the quality?"
                  className="w-full bg-black/40 border border-gray-700 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition-all resize-none"
                />
              </div>

              <button
                onClick={handleReviewSubmit}
                disabled={!rating || !comment.trim()}
                className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-all hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
                Submit Review
              </button>
            </div>
          </div>
        )}

        {/* ── Edit Review Modal ─────────────────────────────────────────────── */}
        {showEditModal && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-[#111] border border-gray-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">

              {/* Modal header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-gray-800">
                <div>
                  <h2 className="text-base font-semibold text-white">Edit Review</h2>
                  <p className="text-xs text-gray-500 mt-0.5">Update your rating and comment</p>
                </div>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-500 hover:text-white"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="p-6 space-y-5">
                {/* Stars */}
                <div>
                  <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-3">Rating</label>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button key={star} type="button" onClick={() => setRating(star)} className="transition-transform hover:scale-110">
                        <svg width="32" height="32" viewBox="0 0 24 24"
                          fill={star <= rating ? "#facc15" : "none"}
                          stroke={star <= rating ? "#facc15" : "#4b5563"}
                          strokeWidth="1.5">
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      </button>
                    ))}
                    <span className="ml-2 text-xs text-gray-500">
                      {["", "Terrible", "Poor", "Average", "Good", "Excellent"][rating]}
                    </span>
                  </div>
                </div>

                {/* Textarea */}
                <div>
                  <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Your Review</label>
                  <textarea
                    value={comment}
                    onChange={e => setComment(e.target.value)}
                    rows={4}
                    className="w-full bg-black/40 border border-gray-700 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition-all resize-none"
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="flex gap-3 px-6 py-5 border-t border-gray-800">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 border border-gray-700 hover:border-gray-600 text-gray-400 hover:text-white py-3 rounded-xl text-sm font-medium transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={async () => { await handleReviewSubmit(); setShowEditModal(false) }}
                  className="flex-1 flex items-center justify-center gap-2 bg-white text-black py-3 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-all hover:-translate-y-0.5"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  Update Review
                </button>
              </div>
            </div>
          </div>
        )}
        <RelatedProducts
          products={relatedProducts}
        />
      </div>
    </div>
  )
}

