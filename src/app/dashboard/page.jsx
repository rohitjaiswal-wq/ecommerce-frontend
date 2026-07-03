"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

export default function DashboardPage() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) setUser(JSON.parse(userData))
  }, [])

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U"

  const quickLinks = [
    {
      href: "/dashboard/orders",
      icon: "M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2",
      label: "My Orders",
      desc: "Track and manage your orders",
      color: "indigo",
    },
    {
      href: "/dashboard/addresses",
      icon: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z",
      label: "Addresses",
      desc: "Manage delivery addresses",
      color: "violet",
    },
    {
      href: "/dashboard/profile",
      icon: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
      label: "Profile",
      desc: "View and edit your details",
      color: "emerald",
    },
    {
      href: "/products",
      icon: "M16 11V7a4 4 0 0 0-8 0v4M5 9h14l1 12H4L5 9z",
      label: "Shop Now",
      desc: "Browse our latest products",
      color: "amber",
    },
  ]

  const colorMap = {
    indigo: "bg-indigo-500/10 border-indigo-500/20 text-indigo-400 group-hover:bg-indigo-500/15",
    violet: "bg-violet-500/10 border-violet-500/20 text-violet-400 group-hover:bg-violet-500/15",
    emerald: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400 group-hover:bg-emerald-500/15",
    amber: "bg-amber-500/10 border-amber-500/20 text-amber-400 group-hover:bg-amber-500/15",
  }

  return (
    <div className="bg-[#0a0a0a] min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-6">

        {/* ── Welcome hero ──────────────────────────────────────────── */}
        <div className="flex items-center gap-5 mb-12 p-6 bg-[#111] border border-gray-800/60 rounded-2xl">
          {/* Avatar */}
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-lg font-bold shrink-0">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Welcome back</p>
            <h1 className="text-xl font-bold text-white truncate">Hello, {user?.name || "User"} 👋</h1>
            <p className="text-xs text-gray-500 mt-0.5">{user?.email}</p>
          </div>
          <span className="text-[10px] font-semibold text-gray-500 bg-[#0d0d0d] border border-gray-800 px-2.5 py-1 rounded-full uppercase tracking-wide shrink-0">
            {user?.role || "USER"}
          </span>
        </div>

        {/* ── Quick action cards ────────────────────────────────────── */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex items-center gap-4 bg-[#111] border border-gray-800/60 hover:border-gray-700 rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5"
            >
              <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${colorMap[link.color]}`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d={link.icon} />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white">{link.label}</p>
                <p className="text-xs text-gray-500 mt-0.5 truncate">{link.desc}</p>
              </div>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-700 group-hover:text-gray-500 group-hover:translate-x-0.5 transition-all shrink-0">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          ))}
        </div>

        {/* ── Profile + Orders detail cards ────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Profile card */}
          <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-800/60">
              <h2 className="text-sm font-semibold text-white">Profile</h2>
              <Link href="/dashboard/profile" className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
                Edit →
              </Link>
            </div>
            <div className="p-5 space-y-3">
              {[
                { label: "Name", value: user?.name || "N/A" },
                { label: "Email", value: user?.email || "N/A" },
                { label: "Role", value: user?.role || "USER" },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between">
                  <span className="text-xs text-gray-600 uppercase tracking-wider">{row.label}</span>
                  <span className="text-xs font-medium text-gray-300">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent orders card */}
          <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-800/60">
              <h2 className="text-sm font-semibold text-white">Recent Orders</h2>
              <Link href="/dashboard/orders" className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
                View all →
              </Link>
            </div>
            <div className="p-5 flex flex-col items-center justify-center text-center py-10 gap-3">
              <div className="w-10 h-10 bg-[#0d0d0d] border border-gray-800 rounded-xl flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-600">
                  <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-400 font-medium">View your latest orders</p>
                <p className="text-xs text-gray-600 mt-1">Track status and delivery updates</p>
              </div>
              <Link
                href="/dashboard/orders"
                className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-white bg-white/5 hover:bg-white/10 border border-gray-700 hover:border-gray-600 px-4 py-2 rounded-xl transition-all"
              >
                View Orders
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

