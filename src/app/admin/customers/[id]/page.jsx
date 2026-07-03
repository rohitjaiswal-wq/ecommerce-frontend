"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { getCustomerById } from "@/services/customer.service"

const statusConfig = {
  PROCESSING:      { color: "text-blue-400 bg-blue-500/10 border-blue-500/20",          dot: "bg-blue-400" },
  PENDING:         { color: "text-amber-400 bg-amber-500/10 border-amber-500/20",       dot: "bg-amber-400" },
  PENDING_PAYMENT: { color: "text-orange-400 bg-orange-500/10 border-orange-500/20",    dot: "bg-orange-400" },
  DELIVERED:       { color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20", dot: "bg-emerald-400" },
  CANCELLED:       { color: "text-red-400 bg-red-500/10 border-red-500/20",             dot: "bg-red-400" },
  SHIPPED:         { color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",    dot: "bg-indigo-400" },
}

function StatusBadge({ status }) {
  const cfg = statusConfig[status] || { color: "text-gray-400 bg-gray-800 border-gray-700", dot: "bg-gray-400" }
  return (
    <span className={`inline-flex items-center gap-1.5 text-[10px] font-semibold px-2.5 py-1 rounded-full border whitespace-nowrap ${cfg.color}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {status}
    </span>
  )
}

export default function CustomerDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [customer, setCustomer] = useState(null)

  const fetchCustomer = async () => {
    try {
      const response = await getCustomerById(id)
      setCustomer(response.customer)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    if (id) fetchCustomer()
  }, [id])

  if (!customer) {
    return (
      <div className="text-white space-y-4 animate-pulse">
        <div className="h-5 bg-[#111] rounded-full w-40" />
        <div className="h-28 bg-[#111] rounded-2xl" />
        <div className="h-40 bg-[#111] rounded-2xl" />
        <div className="h-48 bg-[#111] rounded-2xl" />
      </div>
    )
  }

  const totalSpent   = customer.orders?.reduce((s, o) => s + (o.totalAmount || 0), 0) || 0
  const totalOrders  = customer.orders?.length || 0
  const initials     = customer.name?.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) || "?"

  return (
    <div className="text-white">

      {/* Back + header */}
      <div className="mb-8">
        <button onClick={() => router.push("/admin/customers")}
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-white transition-colors mb-3">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Back to Customers
        </button>
        <p className="text-xs text-gray-500 uppercase tracking-[3px] font-medium mb-1">Admin / Customers</p>
        <h1 className="text-2xl font-bold">Customer Details</h1>
      </div>

      <div className="grid grid-cols-3 gap-5">

        {/* ── LEFT: Profile + Stats ─────────────────────────── */}
        <div className="space-y-5">

          {/* Profile card */}
          <div className="bg-[#111] border border-gray-800/60 rounded-2xl p-6 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xl font-bold mb-4">
              {initials}
            </div>
            <h2 className="text-base font-bold text-white mb-1">{customer.name}</h2>
            <p className="text-xs text-gray-500 mb-4">{customer.email}</p>
            <div className="w-full pt-4 border-t border-gray-800/60 grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-1">Orders</p>
                <p className="text-lg font-black text-white">{totalOrders}</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-1">Spent</p>
                <p className="text-lg font-black text-white">₹{totalSpent.toLocaleString()}</p>
              </div>
            </div>
          </div>

          {/* Addresses card */}
          <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">
            <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-800/60">
              <div className="w-7 h-7 bg-[#0d0d0d] border border-gray-800 rounded-lg flex items-center justify-center shrink-0">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-gray-500">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                  <circle cx="12" cy="9" r="2.5"/>
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-white">Addresses</h3>
              <span className="ml-auto text-[10px] text-gray-600 bg-gray-800 px-2 py-0.5 rounded-full">
                {customer.addresses?.length || 0}
              </span>
            </div>

            {customer.addresses?.length ? (
              <div className="divide-y divide-gray-800/40">
                {customer.addresses.map((addr, i) => (
                  <div key={addr.id} className="px-5 py-4">
                    <div className="flex items-start gap-2.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                      <div className="space-y-0.5">
                        {addr.fullName && <p className="text-xs font-semibold text-white">{addr.fullName}</p>}
                        {addr.addressLine1 && <p className="text-xs text-gray-400">{addr.addressLine1}</p>}
                        {addr.addressLine2 && <p className="text-xs text-gray-400">{addr.addressLine2}</p>}
                        <p className="text-xs text-gray-400">{[addr.city, addr.state].filter(Boolean).join(", ")}</p>
                        {(addr.country || addr.postalCode) && (
                          <p className="text-xs text-gray-500">{[addr.country, addr.postalCode].filter(Boolean).join(" — ")}</p>
                        )}
                        {addr.isDefault && (
                          <span className="inline-block text-[9px] font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-1.5 py-0.5 rounded-full mt-1">
                            Default
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="px-5 py-8 text-center">
                <p className="text-xs text-gray-600">No addresses saved</p>
              </div>
            )}
          </div>

        </div>

        {/* ── RIGHT: Orders (2/3 width) ─────────────────────── */}
        <div className="col-span-2">
          <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800/60">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 bg-[#0d0d0d] border border-gray-800 rounded-lg flex items-center justify-center shrink-0">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-gray-500">
                    <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
                    <rect x="9" y="3" width="6" height="4" rx="1"/>
                  </svg>
                </div>
                <h3 className="text-sm font-semibold text-white">Orders</h3>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] text-gray-600 bg-gray-800 px-2 py-0.5 rounded-full">{totalOrders} total</span>
                <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">₹{totalSpent.toLocaleString()} spent</span>
              </div>
            </div>

            {/* Orders col headers */}
            {customer.orders?.length > 0 && (
              <div className="grid grid-cols-[2fr_1fr_1fr_0.8fr] gap-4 px-6 py-3 border-b border-gray-800/60">
                {["Order ID","Status","Amount","Date"].map(h => (
                  <p key={h} className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider">{h}</p>
                ))}
              </div>
            )}

            {customer.orders?.length ? (
              <div className="divide-y divide-gray-800/40">
                {customer.orders.map(order => (
                  <div key={order.id}
                    onClick={() => router.push(`/admin/orders/${order.id}`)}
                    className="group grid grid-cols-[2fr_1fr_1fr_0.8fr] gap-4 px-6 py-4 hover:bg-white/5 cursor-pointer transition-colors items-center">
                    <p className="text-xs font-mono text-gray-400 truncate group-hover:text-white transition-colors">{order.id}</p>
                    <div><StatusBadge status={order.status} /></div>
                    <p className="text-sm font-bold text-white">₹{order.totalAmount?.toLocaleString()}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-gray-500">
                        {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "—"}
                      </p>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                        className="text-gray-700 group-hover:text-gray-500 group-hover:translate-x-0.5 transition-all">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-10 h-10 bg-[#0d0d0d] border border-gray-800 rounded-xl flex items-center justify-center mb-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-600">
                    <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
                    <rect x="9" y="3" width="6" height="4" rx="1"/>
                  </svg>
                </div>
                <p className="text-sm text-gray-500">No orders yet</p>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  )
}                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          