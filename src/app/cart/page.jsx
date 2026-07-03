"use client"

import { useEffect, useState } from "react"
import { getCart, updateCartItem, deleteCartItem } from "@/services/cart.service"
import Link from "next/link"
import { useDispatch } from "react-redux"
import { fetchCart } from "@/redux/slices/cartSlice"
import Cookies from "js-cookie"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"
import { getRelatedProducts } from "@/services/product.service"
import CheckoutUpsellModal from "@/components/store/CheckoutUpsellModal"
// ─── Cart Item Card ───────────────────────────────────────────────────────────
function CartItem({ item, onQuantity, onDelete }) {
  const price = item.variant?.price > 0 ? item.variant.price : item.product.price
  const lineTotal = price * item.quantity

  return (
    <div className="group flex gap-5 bg-[#111] border border-gray-800/60 hover:border-gray-700 rounded-2xl p-5 transition-all duration-200">

      {/* Thumbnail */}
      <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-[#0d0d0d] border border-gray-800">
        {item.product.thumbnail ? (
          <img
            src={item.product.thumbnail}
            alt={item.product.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-700">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-white truncate leading-snug">
              {item.product.title}
            </h3>
            {item.variant?.sku && (
              <p className="text-xs text-gray-600 mt-0.5">SKU: {item.variant.sku}</p>
            )}
            <p className="text-xs text-gray-500 mt-1">₹{price} / unit</p>
          </div>

          {/* Line total */}
          <span className="text-base font-bold text-white shrink-0">₹{lineTotal.toLocaleString()}</span>
        </div>

        {/* Qty + Remove */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center bg-black/50 border border-gray-800 rounded-xl overflow-hidden">
            <button
              onClick={() => onQuantity(item.id, Math.max(1, item.quantity - 1))}
              className="w-9 h-9 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-colors text-base cursor-pointer"
            >
              −
            </button>
            <span className="w-10 text-center text-sm font-semibold text-white">{item.quantity}</span>
            <button
              onClick={() => onQuantity(item.id, item.quantity + 1)}
              className="w-9 h-9 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-colors text-base cursor-pointer"
            >
              +
            </button>
          </div>

          <button
            onClick={() => onDelete(item.id)}
            className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-red-400 transition-colors cursor-pointer"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
            Remove
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function CartPage() {
  const [checkingAuth, setCheckingAuth] = useState(true)
  const router = useRouter()
  const dispatch = useDispatch()
  const [cart, setCart] = useState(null)
  const [showUpsell, setShowUpsell] = useState(false)
  const [recommendedProducts, setRecommendedProducts] = useState([])
  const fetchCart = async () => {
    try {
      const response = await getCart()
      setCart(response.cart)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    const token = Cookies.get("token")
    if (!token) {
      toast.error("Please login first")
      router.push("/login")
      return
    }
    setCheckingAuth(false)
    fetchCart()
  }, [])

  const handleQuantity = async (itemId, quantity) => {
    try {
      await updateCartItem(itemId, quantity)
      await fetchCart()
      dispatch(fetchCart())
    } catch (error) {
      console.log(error)
    }
  }

  const handleDelete = async (itemId) => {
    try {
      await deleteCartItem(itemId)
      await fetchCart()
      dispatch(fetchCart())
    } catch (error) {
      console.log(error)
    }
  }
  const handleCheckout = async () => {

    try {

      if (!cart?.items?.length) {

        router.push("/checkout")

        return

      }

      let allRecommendedProducts = []

      for (const item of cart.items) {

        const response =
          await getRelatedProducts(
            item.product.id
          )

        if (response.products) {

          allRecommendedProducts.push(
            ...response.products
          )

        }

      }

      const uniqueProducts =

        Array.from(

          new Map(

            allRecommendedProducts.map(

              product => [

                product.id,

                product

              ]

            )

          ).values()

        )

      const cartProductIds =

        cart.items.map(

          item => item.product.id

        )

      const filteredProducts =

        uniqueProducts.filter(

          product =>

            !cartProductIds.includes(
              product.id
            )

        )

      if (filteredProducts.length === 0) {

        router.push("/checkout")

        return

      }

      setRecommendedProducts(
        filteredProducts
      )

      setShowUpsell(true)

    }

    catch (error) {

      console.log(error)

      router.push("/checkout")

    }

  }
  const total = cart?.items?.reduce((sum, item) => {
    const price = item.variant?.price > 0 ? item.variant.price : item.product.price
    return sum + price * item.quantity
  }, 0) || 0

  const itemCount = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0

  if (checkingAuth) return null

  const isEmpty = !cart?.items?.length

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Header */}
        <div className="mb-10">
          <p className="text-xs text-gray-500 uppercase tracking-[3px] font-medium mb-2">Shopping</p>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <h1 className="text-3xl font-bold text-white">Your Cart</h1>
            {!isEmpty && (
              <span className="text-sm text-gray-500">{itemCount} {itemCount === 1 ? "item" : "items"}</span>
            )}
          </div>
        </div>

        {/* Empty state */}
        {isEmpty ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-20 h-20 bg-[#111] border border-gray-800 rounded-3xl flex items-center justify-center mb-6">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-gray-600">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
            </div>
            <p className="text-white font-semibold text-lg mb-2">Your cart is empty</p>
            <p className="text-sm text-gray-500 mb-8">Looks like you haven't added anything yet</p>
            <Link
              href="/products"
              className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-all hover:-translate-y-0.5"
            >
              Browse Products
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

            {/* Cart items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onQuantity={handleQuantity}
                  onDelete={handleDelete}
                />
              ))}
            </div>

            {/* Order summary */}
            <div className="sticky top-24">
              <div className="bg-[#111] border border-gray-800/60 rounded-2xl p-6 space-y-5">
                <h2 className="text-base font-semibold text-white">Order Summary</h2>

                {/* Line items summary */}
                <div className="space-y-3">
                  {cart.items.map((item) => {
                    const price = item.variant?.price > 0 ? item.variant.price : item.product.price
                    return (
                      <div key={item.id} className="flex items-center justify-between gap-3">
                        <span className="text-xs text-gray-500 truncate flex-1">
                          {item.product.title}
                          <span className="text-gray-700 ml-1">×{item.quantity}</span>
                        </span>
                        <span className="text-xs text-gray-300 shrink-0">₹{(price * item.quantity).toLocaleString()}</span>
                      </div>
                    )
                  })}
                </div>

                <div className="border-t border-gray-800 pt-4 space-y-2">
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>Subtotal</span>
                    <span>₹{total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>Shipping</span>
                    <span className="text-emerald-400">Free</span>
                  </div>
                </div>

                <div className="border-t border-gray-800 pt-4 flex justify-between items-center">
                  <span className="text-sm font-semibold text-white">Total</span>
                  <span className="text-xl font-black text-white">₹{total.toLocaleString()}</span>
                </div>

                <button
                  onClick={handleCheckout}
                  className="flex items-center justify-center gap-2 w-full bg-white text-black py-3.5 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-white/10 cursor-pointer"
                >
                  Proceed to Checkout
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>

                <Link
                  href="/products"
                  className="flex items-center justify-center gap-2 w-full border border-gray-700 hover:border-gray-600 text-gray-400 hover:text-white py-3 rounded-xl text-sm font-medium transition-all"
                >
                  Continue Shopping
                </Link>

                {/* Trust */}
                <div className="flex items-center justify-center gap-4 pt-2">
                  {["Secure", "Fast Ship", "Easy Return"].map((t) => (
                    <span key={t} className="text-[10px] text-gray-600 flex items-center gap-1">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-gray-700">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
      <CheckoutUpsellModal

        isOpen={showUpsell}

        products={recommendedProducts}

        onClose={() => setShowUpsell(false)}

      />
    </div>
  )
}

