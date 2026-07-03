"use client"

import {
  useEffect,
  useState
} from "react"

import {
  getWishlist,
  removeWishlist
} from "@/services/wishlist.service"
import Link from "next/link"
export default function WishlistPage() {

  const [wishlist,
    setWishlist] =
    useState([])

  const fetchWishlist =
    async () => {

      const response =
        await getWishlist()

      setWishlist(
        response.wishlist
      )
  }

  useEffect(() => {

    fetchWishlist()

  }, [])

  return (

    <div className="max-w-7xl mx-auto px-6 py-12">

      <h1 className="text-3xl font-bold mb-8">

        My Wishlist

      </h1>

      {wishlist.length === 0 ? (

  <div className="flex flex-col items-center justify-center py-24 text-center">

    <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">

      <svg
        width="36"
        height="36"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="text-gray-500"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>

    </div>

    <h2 className="text-2xl font-bold mb-2">
      Your Wishlist is Empty
    </h2>

    <p className="text-gray-400 max-w-md mb-8">
      Looks like you haven't added any products to your wishlist yet.
      Save products you love and find them here anytime.
    </p>

    <Link
      href="/products"
      className="bg-white text-black px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all"
    >
      Browse Products
    </Link>

  </div>

) : (

  <div className="grid md:grid-cols-3 gap-6">

    {wishlist.map((item) => (

      <div
        key={item.id}
        className="relative border border-gray-800 rounded-2xl p-4 bg-[#111] hover:border-gray-700 transition-all"
      >

        <Link
          href={`/products/${item.product.slug}`}
        >

          <img
            src={item.product.thumbnail}
            className="w-full h-52 object-cover rounded-lg cursor-pointer"
            alt={item.product.title}
          />

          <h3 className="mt-4 font-semibold hover:text-indigo-400 transition-colors cursor-pointer">
            {item.product.title}
          </h3>

        </Link>

        <button

          onClick={async (e) => {

            e.preventDefault()

            await removeWishlist(
              item.product.id
            )

            fetchWishlist()

          }}

          className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/70 backdrop-blur border border-gray-700 flex items-center justify-center hover:scale-110 transition-all cursor-pointer"
        >

          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="2"
            className="text-red-500"
          >

            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>

          </svg>

        </button>

      </div>

    ))}

  </div>

)}
</div>
  )
}