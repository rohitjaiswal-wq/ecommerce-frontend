"use client"

import { useEffect, useState } from "react"
import { getCustomers } from "@/services/customer.service"
import { useRouter } from "next/navigation"

export default function CustomersPage() {
  const router = useRouter()
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")

  const fetchCustomers = async () => {
    try {
      const response = await getCustomers()
      setCustomers(response.customers || [])
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchCustomers() }, [])

  const filtered = customers.filter(c =>
    !search ||
    c.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.email?.toLowerCase().includes(search.toLowerCase())
  )

  const totalRevenue = customers.reduce((sum, c) => sum + (c.totalSpent || 0), 0)
  const totalOrders  = customers.reduce((sum, c) => sum + (c.totalOrders || 0), 0)
  const topSpender   = customers.reduce((top, c) => (!top || c.totalSpent > top.totalSpent ? c : top), null)

  return (
    <div className="text-white">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-[3px] font-medium mb-1">Admin</p>
          <h1 className="text-2xl font-bold text-white">Customers</h1>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400 bg-[#111] border border-gray-800 px-3 py-2 rounded-xl">
          <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
          {customers.length} registered
        </div>
      </div>

      {/* KPI strip */}
      {!loading && customers.length > 0 && (
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            {
              label: "Total Customers", value: customers.length,
              icon: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
              accent: "from-indigo-500/10 to-indigo-500/5 border-indigo-500/20 text-indigo-400",
            },
            {
              label: "Total Revenue", value: `₹${totalRevenue.toLocaleString()}`,
              icon: <><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 1 0 0 7h5a3.5 3.5 0 1 0 0 7H6"/></>,
              accent: "from-emerald-500/10 to-emerald-500/5 border-emerald-500/20 text-emerald-400",
            },
            {
              label: "Total Orders", value: totalOrders,
              icon: <><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/></>,
              accent: "from-amber-500/10 to-amber-500/5 border-amber-500/20 text-amber-400",
            },
          ].map(k => (
            <div key={k.label} className={`bg-gradient-to-br ${k.accent} border rounded-2xl p-5`}>
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">{k.label}</p>
                <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="opacity-60">{k.icon}</svg>
                </div>
              </div>
              <p className="text-2xl font-black text-white">{k.value}</p>
            </div>
          ))}
        </div>
      )}

      {/* Search */}
      <div className="flex items-center gap-3 bg-[#111] border border-gray-800 focus-within:border-gray-600 rounded-2xl px-4 mb-6 transition-colors">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-600 shrink-0">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="flex-1 bg-transparent py-3.5 text-sm text-white placeholder:text-gray-600 outline-none"
        />
        {search && (
          <button onClick={() => setSearch("")} className="text-gray-600 hover:text-white transition-colors">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        )}
      </div>

      {/* Table */}
      <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">

        {/* Header row */}
        <div className="grid grid-cols-[1fr_1.5fr_0.6fr_0.8fr] gap-4 px-5 py-3 border-b border-gray-800/60">
          {["Customer","Email","Orders","Total Spent"].map(h => (
            <p key={h} className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider">{h}</p>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <div className="divide-y divide-gray-800/40 animate-pulse">
            {[1,2,3,4].map(i => (
              <div key={i} className="grid grid-cols-[1fr_1.5fr_0.6fr_0.8fr] gap-4 px-5 py-4 items-center">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-800 rounded-full shrink-0" />
                  <div className="h-3 bg-gray-800 rounded-full flex-1" />
                </div>
                <div className="h-3 bg-gray-800 rounded-full" />
                <div className="h-3 bg-gray-800 rounded-full w-8" />
                <div className="h-3 bg-gray-800 rounded-full w-16" />
              </div>
            ))}
          </div>
        )}

        {/* Empty */}
        {!loading && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-12 h-12 bg-[#0d0d0d] border border-gray-800 rounded-2xl flex items-center justify-center mb-4">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-600">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
              </svg>
            </div>
            <p className="text-sm text-gray-500 font-medium">No customers found</p>
            {search && <p className="text-xs text-gray-600 mt-1">Try a different search term</p>}
          </div>
        )}

        {/* Rows */}
        {!loading && filtered.length > 0 && (
          <div className="divide-y divide-gray-800/40">
            {filtered.map((customer, i) => {
              const isTop = topSpender?.id === customer.id && customers.length > 1
              return (
                <div
                  key={customer.id}
                  onClick={() => router.push(`/admin/customers/${customer.id}`)}
                  className="group grid grid-cols-[1fr_1.5fr_0.6fr_0.8fr] gap-4 px-5 py-4 hover:bg-white/5 cursor-pointer transition-colors items-center"
                >
                  {/* Customer */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 bg-gradient-to-br ${
                      i % 4 === 0 ? "from-indigo-500 to-violet-600"
                      : i % 4 === 1 ? "from-emerald-500 to-teal-600"
                      : i % 4 === 2 ? "from-amber-500 to-orange-600"
                      : "from-pink-500 to-rose-600"
                    }`}>
                      {customer.name?.[0]?.toUpperCase() || "?"}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="text-sm font-medium text-white truncate group-hover:text-white transition-colors">{customer.name}</p>
                        {isTop && (
                          <span className="text-[9px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded-full shrink-0">TOP</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <p className="text-xs text-gray-400 truncate">{customer.email}</p>

                  {/* Orders */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-semibold text-white">{customer.totalOrders}</span>
                    <span className="text-[10px] text-gray-600">orders</span>
                  </div>

                  {/* Total Spent */}
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-white">₹{customer.totalSpent?.toLocaleString()}</p>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                      className="text-gray-700 group-hover:text-gray-500 group-hover:translate-x-0.5 transition-all">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Footer */}
        {!loading && filtered.length > 0 && (
          <div className="px-5 py-3 border-t border-gray-800/60">
            <p className="text-xs text-gray-600">Showing {filtered.length} of {customers.length} customers</p>
          </div>
        )}
      </div>
    </div>
  )
}