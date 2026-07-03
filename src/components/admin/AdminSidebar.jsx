"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useDispatch } from "react-redux"
import { setCartCount } from "@/redux/slices/cartSlice"
export default function AdminSidebar() {
  const dispatch = useDispatch()
  const pathname = usePathname()
  const [productOpen, setProductOpen] = useState(true)
  const [orderOpen, setOrderOpen] = useState(true)
  const router = useRouter()
  const handleLogout = () => {

    document.cookie =
      "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;"

    document.cookie =
      "role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;"

    localStorage.removeItem(
    "user"
  )
console.log(
  "logout clicked"
)
  dispatch(setCartCount(0))
  console.log(
  "cart reset"
)
    router.replace("/login")
    router.refresh()
  }
  return (
    <div className="w-52 h-full flex flex-col bg-[#0d0d0d] text-white p-5 overflow-hidden">

      <h1 className="text-lg font-bold mb-8 shrink-0">Admin Panel</h1>

      <nav className="space-y-1 flex-1">

        {/* Dashboard */}
        <Link
          href="/admin"
          className={`block px-3 py-2.5 rounded-xl text-sm transition ${pathname === "/admin"
              ? "bg-white text-black font-medium"
              : "text-gray-400 hover:bg-gray-800 hover:text-white"
            }`}
        >
          Dashboard
        </Link>

        {/* Products Dropdown */}
        <div>
          <button
            onClick={() => setProductOpen(!productOpen)}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition ${pathname.includes("/admin/products")
                ? "bg-white text-black font-medium"
                : "text-gray-400 hover:bg-gray-800 hover:text-white"
              }`}
          >
            <span>Products</span>
            <span className="text-xs">{productOpen ? "−" : "+"}</span>
          </button>

          {productOpen && (
            <div className="ml-3 mt-1 space-y-0.5 border-l border-gray-800 pl-3">
              <Link
                href="/admin/products"
                className={`block px-2 py-2 rounded-lg text-sm transition ${pathname === "/admin/products"
                    ? "bg-gray-800 text-white"
                    : "text-gray-500 hover:bg-gray-900 hover:text-white"
                  }`}
              >
                All Products
              </Link>
              <Link
                href="/admin/products/categories"
                className={`block px-2 py-2 rounded-lg text-sm transition ${pathname === "/admin/products/categories"
                    ? "bg-gray-800 text-white"
                    : "text-gray-500 hover:bg-gray-900 hover:text-white"
                  }`}
              >
                Categories
              </Link>
            </div>
          )}
        </div>

        {/* Orders */}
{/* Orders Dropdown */}
<div>

  <button
    onClick={() => setOrderOpen(!orderOpen)}
    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition ${
      pathname.includes("/admin/orders") ||
      pathname.includes("/admin/returns")
        ? "bg-white text-black font-medium"
        : "text-gray-400 hover:bg-gray-800 hover:text-white"
    }`}
  >

    <span>Orders</span>

    <span className="text-xs">
      {orderOpen ? "−" : "+"}
    </span>

  </button>

  {orderOpen && (

    <div className="ml-3 mt-1 space-y-0.5 border-l border-gray-800 pl-3">

      <Link
        href="/admin/orders"
        className={`block px-2 py-2 rounded-lg text-sm transition ${
          pathname === "/admin/orders"
            ? "bg-gray-800 text-white"
            : "text-gray-500 hover:bg-gray-900 hover:text-white"
        }`}
      >
        All Orders
      </Link>

      <Link
        href="/admin/returns"
        className={`block px-2 py-2 rounded-lg text-sm transition ${
          pathname === "/admin/returns"
            ? "bg-gray-800 text-white"
            : "text-gray-500 hover:bg-gray-900 hover:text-white"
        }`}
      >
        Returns
      </Link>

    </div>

  )}

</div>

        {/* Customers */}
        <Link
          href="/admin/customers"
          className={`block px-3 py-2.5 rounded-xl text-sm transition ${pathname === "/admin/customers"
              ? "bg-white text-black font-medium"
              : "text-gray-400 hover:bg-gray-800 hover:text-white"
            }`}
        >
          Customers
        </Link>
        <button
          onClick={handleLogout}
          className="mt-10 w-full bg-red-600 hover:bg-red-700 transition py-3 rounded-lg font-medium cursor-pointer"
        >
          Logout
        </button>

      </nav>
    </div>
  )
}

