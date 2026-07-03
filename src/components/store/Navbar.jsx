"use client"

import Link from "next/link"
import { useSelector, useDispatch } from "react-redux"
import { fetchCart } from "@/redux/slices/cartSlice"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
export default function Navbar() {
const dispatch = useDispatch()

const cartCount = useSelector(
  (state) => state.cart.cartCount
)
const [user, setUser] =
  useState(null)
useEffect(() => {

  const storedUser =
    localStorage.getItem("user")

  if (storedUser) {

    setUser(JSON.parse(storedUser))

  }

  dispatch(fetchCart())

}, [dispatch])
  const pathname = usePathname()

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/dashboard", label: "Account" },
  ]

  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-gray-800/60">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-7 h-7 bg-white rounded-lg flex items-center justify-center group-hover:scale-95 transition-transform">
            <svg width="14" height="14" viewBox="0 0 32 32" fill="none">
              <rect width="13" height="13" rx="2.5" fill="black"/>
              <rect x="17" width="13" height="13" rx="2.5" fill="black" fillOpacity="0.5"/>
              <rect y="17" width="13" height="13" rx="2.5" fill="black" fillOpacity="0.5"/>
              <rect x="17" y="17" width="13" height="13" rx="2.5" fill="black"/>
            </svg>
          </div>
          <span className="text-white font-bold text-base tracking-wide">LUXE</span>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? "bg-white/10 text-white"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">

          {/* Search */}
          <button className="hidden sm:flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 border border-gray-800 hover:border-gray-700 rounded-xl text-gray-500 hover:text-gray-300 transition-all text-sm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
            <span className="text-xs hidden lg:block">Search</span>
          </button>

          {/* Account */}
          <Link
            href="/dashboard"
            className="hidden sm:flex items-center justify-center w-9 h-9 bg-white/5 hover:bg-white/10 border border-gray-800 hover:border-gray-700 rounded-xl text-gray-400 hover:text-white transition-all"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </Link>
          {user && (

  <Link
    href="/wishlist"
    className="hidden sm:flex items-center justify-center w-9 h-9 bg-white/5 hover:bg-white/10 border border-gray-800 hover:border-red-500 rounded-xl text-gray-400 hover:text-red-500 transition-all"
  >

    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >

      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>

    </svg>

  </Link>

)}

          {/* Cart */}
          <Link
            href="/cart"
            className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-all hover:-translate-y-px hover:shadow-lg hover:shadow-white/10 relative"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="flex items-center justify-center bg-indigo-500 text-white text-[10px] font-bold w-4 h-4 rounded-full leading-none">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

        </div>
      </div>
    </header>
  )
}



