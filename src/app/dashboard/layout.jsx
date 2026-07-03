"use client"

import Link from "next/link"

import Cookies from "js-cookie"
import { useDispatch } from "react-redux"
import { setCartCount } from "@/redux/slices/cartSlice"
import {
  useRouter
} from "next/navigation"
import { useState,useEffect } from "react"
export default function DashboardLayout({
  children
}) {
  const dispatch = useDispatch()

  const router =
    useRouter()
    const [loading,
  setLoading] =
  useState(true)
useEffect(() => {

  const token =
    Cookies.get(
      "token"
    )

  if (!token) {

    router.replace(
      "/login"
    )

    return
  }

  setLoading(false)

}, [router])
const handleLogout =
  () => {

    Cookies.remove(
      "token"
    )

    Cookies.remove(
      "role"
    )

    localStorage.removeItem(
      "user"
    )

    dispatch(setCartCount(0))

    router.push(
      "/login"
    )
  }
if (loading) {

  return (

    <div className="p-10">

      Loading...

    </div>

  )
}
  return (

    <div className="max-w-7xl mx-auto py-10 px-6">

      <div className="grid grid-cols-12 gap-10">

        <div className="col-span-3">

          <h2 className="font-bold text-xl mb-6">
            Account
          </h2>

          <div className="flex flex-col gap-4">

            <Link href="/dashboard">
              Overview
            </Link>

            <Link href="/dashboard/profile">
              Profile
            </Link>

            <Link href="/dashboard/addresses">
              Addresses
            </Link>

            <Link href="/dashboard/orders">
              Orders
            </Link>

            <button
              onClick={
                handleLogout
              }
              className="text-left text-red-500 cursor-pointer"
            >
              Logout
            </button>

          </div>

        </div>

        <div className="col-span-9">

          {children}

        </div>

      </div>

    </div>
  )
}