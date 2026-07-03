"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { getOrders } from "@/services/order.service"

const statusConfig = {
  PROCESSING:      { color: "text-blue-400 bg-blue-500/10 border-blue-500/20",       dot: "bg-blue-400" },
  PENDING:         { color: "text-amber-400 bg-amber-500/10 border-amber-500/20",     dot: "bg-amber-400" },
  PENDING_PAYMENT: { color: "text-orange-400 bg-orange-500/10 border-orange-500/20",  dot: "bg-orange-400" },
  DELIVERED:       { color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20", dot: "bg-emerald-400" },
  CANCELLED:       { color: "text-red-400 bg-red-500/10 border-red-500/20",           dot: "bg-red-400" },
  SHIPPED:         { color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",  dot: "bg-indigo-400" },
}

function StatusBadge({ status }) {
  const cfg = statusConfig[status] || { color: "text-gray-400 bg-gray-800 border-gray-700", dot: "bg-gray-400" }
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border whitespace-nowrap ${cfg.color}`}>
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${cfg.dot}`} />
      {status}
    </span>
  )
}

export default function OrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchOrders = async () => {
    try {
      const response = await getOrders()
      setOrders(response.orders)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchOrders() }, [])

  return (
    <div className="bg-[#0a0a0a] min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-6">

        {/* Header */}
        <div className="mb-8">
          <p className="text-xs text-gray-500 uppercase tracking-[3px] font-medium mb-2">Account</p>
          <div className="flex items-end justify-between">
            <h1 className="text-2xl font-bold text-white">My Orders</h1>
            {!loading && orders.length > 0 && (
              <span className="text-xs text-gray-500">{orders.length} {orders.length === 1 ? "order" : "orders"}</span>
            )}
          </div>
        </div>

        {/* Loading skeletons */}
        {loading && (
          <div className="space-y-3 animate-pulse">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-[#111] border border-gray-800 rounded-2xl p-5 h-20" />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && orders.length === 0 && (
          <div className="flex flex-col items-center justify-center py-28 text-center bg-[#111] border border-dashed border-gray-800 rounded-2xl">
            <div className="w-14 h-14 bg-[#0d0d0d] border border-gray-800 rounded-2xl flex items-center justify-center mb-4">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-gray-600">
                <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
                <rect x="9" y="3" width="6" height="4" rx="1" ry="1"/>
              </svg>
            </div>
            <p className="text-sm font-semibold text-gray-400 mb-1">No orders yet</p>
            <p className="text-xs text-gray-600 mb-6">Your orders will appear here once you place one</p>
            <Link href="/products" className="flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-all hover:-translate-y-0.5">
              Start Shopping
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        )}

        {/* Orders list */}
        {!loading && orders.length > 0 && (
          <div className="space-y-3">
            {orders.map((order) => (
              <Link key={order.id} href={`/dashboard/orders/${order.id}`} className="group block">
                <div className="bg-[#111] border border-gray-800/60 hover:border-gray-600 rounded-2xl px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/30">

                  {/* Fixed 4-column grid: Order ID | Status | Total | Arrow */}
                  <div className="grid grid-cols-[1fr_180px_120px_40px] items-center gap-4">

                    {/* Order ID */}
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider mb-1">Order ID</p>
                      <p className="text-xs font-mono text-gray-300 truncate">{order.id}</p>
                    </div>

                    {/* Status — fixed 180px so even PENDING_PAYMENT fits */}
                    <div>
                      <p className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Status</p>
                      <StatusBadge status={order.status} />
                    </div>

                    {/* Total — always in its own 120px column */}
                    <div>
                      <p className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider mb-1">Total</p>
                      <p className="text-sm font-bold text-white">₹{order.totalAmount?.toLocaleString()}</p>
                    </div>

                    {/* Arrow */}
                    <div className="flex justify-end">
                      <div className="w-8 h-8 bg-white/5 group-hover:bg-white/10 border border-gray-700 group-hover:border-gray-600 rounded-xl flex items-center justify-center transition-all">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-500 group-hover:text-white group-hover:translate-x-0.5 transition-all">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>

                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}