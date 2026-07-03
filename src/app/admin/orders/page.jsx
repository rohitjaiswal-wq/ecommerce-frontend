// "use client"

// import {
//   useEffect,
//   useState
// } from "react"

// import {
//   useRouter
// } from "next/navigation"

// import {
//   getAdminOrders
// } from "@/services/admin-order.service"

// export default function OrdersPage() {

//   const router =
//     useRouter()

//   const [orders,
//     setOrders] =
//     useState([])

//   const [loading,
//     setLoading] =
//     useState(true)

//   const fetchOrders =
//     async () => {

//       try {

//         const response =
//           await getAdminOrders()

//         setOrders(
//           response.orders
//         )

//       } catch (error) {

//         console.log(error)

//       } finally {

//         setLoading(false)
//       }
//     }

//   useEffect(() => {

//     fetchOrders()

//   }, [])

//   return (

//     <div>

//       <h1 className="text-4xl font-bold mb-8">

//         Orders

//       </h1>

//       <div className="bg-white rounded-lg overflow-hidden">

//         <table className="w-full">

//           <thead>

//             <tr className="border-b text-black">

//               <th className="p-4 text-left">
//                 Order ID
//               </th>

//               <th className="p-4 text-left">
//                 Customer
//               </th>

//               <th className="p-4 text-left">
//                 Email
//               </th>

//               <th className="p-4 text-left">
//                 Total
//               </th>

//               <th className="p-4 text-left">
//                 Status
//               </th>

//               <th className="p-4 text-left">
//                 Date
//               </th>

//             </tr>

//           </thead>

//           <tbody>

//             {
//               loading ? (

//                 <tr>

//                   <td
//                     colSpan="6"
//                     className="p-6 text-center text-black"
//                   >
//                     Loading...
//                   </td>

//                 </tr>

//               ) :

//               orders.length === 0 ? (

//                 <tr>

//                   <td
//                     colSpan="6"
//                     className="p-6 text-center text-black"
//                   >
//                     No Orders Found
//                   </td>

//                 </tr>

//               ) :

//               orders.map(
//                 (order) => (

//                   <tr
//                     key={order.id}
//                     onClick={() =>
//                       router.push(
//                         `/admin/orders/${order.id}`
//                       )
//                     }
//                     className="border-b text-black cursor-pointer hover:bg-gray-100"
//                   >

//                     <td className="p-4">

//                       {order.id}

//                     </td>

//                     <td className="p-4">

//                       {order.user.name}

//                     </td>

//                     <td className="p-4">

//                       {order.user.email}

//                     </td>

//                     <td className="p-4">

//                       ₹
//                       {order.totalAmount}

//                     </td>

//                     <td className="p-4">

//                       {order.status}

//                     </td>

//                     <td className="p-4">

//                       {
//                         new Date(
//                           order.createdAt
//                         ).toLocaleDateString()
//                       }

//                     </td>

//                   </tr>
//                 )
//               )
//             }

//           </tbody>

//         </table>

//       </div>

//     </div>
//   )
// }







"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getAdminOrders } from "@/services/admin-order.service"

const statusConfig = {
  PROCESSING:      { color: "text-blue-400 bg-blue-500/10 border-blue-500/20",        dot: "bg-blue-400" },
  PENDING:         { color: "text-amber-400 bg-amber-500/10 border-amber-500/20",      dot: "bg-amber-400" },
  PENDING_PAYMENT: { color: "text-orange-400 bg-orange-500/10 border-orange-500/20",   dot: "bg-orange-400" },
  DELIVERED:       { color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",dot: "bg-emerald-400" },
  CANCELLED:       { color: "text-red-400 bg-red-500/10 border-red-500/20",            dot: "bg-red-400" },
  SHIPPED:         { color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",   dot: "bg-indigo-400" },
}

function StatusBadge({ status }) {
  const cfg = statusConfig[status] || { color: "text-gray-400 bg-gray-800 border-gray-700", dot: "bg-gray-400" }
  return (
    <span className={`inline-flex items-center gap-1.5 text-[10px] font-semibold px-2.5 py-1 rounded-full border whitespace-nowrap ${cfg.color}`}>
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${cfg.dot}`} />
      {status}
    </span>
  )
}

export default function OrdersPage() {
  const router = useRouter()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("ALL")

  const fetchOrders = async () => {
    try {
      const response = await getAdminOrders()
      setOrders(response.orders)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchOrders() }, [])

  const statuses = ["ALL", ...Object.keys(statusConfig)]

  const filtered = orders.filter(o => {
    const matchSearch = !search ||
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
      o.user?.email?.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === "ALL" || o.status === statusFilter
    return matchSearch && matchStatus
  })

  // summary counts
  const counts = orders.reduce((acc, o) => {
    acc[o.status] = (acc[o.status] || 0) + 1
    return acc
  }, {})

  return (
    <div className="text-white">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-[3px] font-medium mb-1">Admin</p>
          <h1 className="text-2xl font-bold text-white">Orders</h1>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400 bg-[#111] border border-gray-800 px-3 py-2 rounded-xl">
          <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
          {orders.length} total
        </div>
      </div>

      {/* Status summary pills */}
      {!loading && orders.length > 0 && (
        <div className="flex items-center gap-3 flex-wrap mb-6">
          {Object.entries(counts).map(([status, count]) => {
            const cfg = statusConfig[status] || { color: "text-gray-400 bg-gray-800 border-gray-700", dot: "bg-gray-400" }
            return (
              <button key={status} onClick={() => setStatusFilter(statusFilter === status ? "ALL" : status)}
                className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${statusFilter === status ? cfg.color + " ring-2 ring-offset-1 ring-offset-[#0a0a0a]" : cfg.color + " opacity-60 hover:opacity-100"}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                {status} <span className="opacity-70">({count})</span>
              </button>
            )
          })}
          {statusFilter !== "ALL" && (
            <button onClick={() => setStatusFilter("ALL")} className="text-xs text-gray-500 hover:text-white transition-colors ml-1">
              Clear ×
            </button>
          )}
        </div>
      )}

      {/* Search */}
      <div className="flex items-center gap-3 bg-[#111] border border-gray-800 focus-within:border-gray-600 rounded-2xl px-4 mb-6 transition-colors">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-600 shrink-0">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          type="text"
          placeholder="Search by order ID, customer name or email..."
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

        {/* Table header */}
        <div className="grid grid-cols-[2fr_1.2fr_1.5fr_0.8fr_1.2fr_0.8fr] gap-4 px-5 py-3 border-b border-gray-800/60">
          {["Order ID","Customer","Email","Total","Status","Date"].map(h => (
            <p key={h} className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider">{h}</p>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <div className="space-y-0 divide-y divide-gray-800/40 animate-pulse">
            {[1,2,3,4,5].map(i => (
              <div key={i} className="grid grid-cols-[2fr_1.2fr_1.5fr_0.8fr_1.2fr_0.8fr] gap-4 px-5 py-4">
                {[1,2,3,4,5,6].map(j => <div key={j} className="h-3 bg-gray-800 rounded-full" />)}
              </div>
            ))}
          </div>
        )}

        {/* Empty */}
        {!loading && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-12 h-12 bg-[#0d0d0d] border border-gray-800 rounded-2xl flex items-center justify-center mb-4">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-600">
                <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
                <rect x="9" y="3" width="6" height="4" rx="1"/>
              </svg>
            </div>
            <p className="text-sm text-gray-500 font-medium">No orders found</p>
            {search && <p className="text-xs text-gray-600 mt-1">Try a different search term</p>}
          </div>
        )}

        {/* Rows */}
        {!loading && filtered.length > 0 && (
          <div className="divide-y divide-gray-800/40">
            {filtered.map(order => (
              <div
                key={order.id}
                onClick={() => router.push(`/admin/orders/${order.id}`)}
                className="group grid grid-cols-[2fr_1.2fr_1.5fr_0.8fr_1.2fr_0.8fr] gap-4 px-5 py-4 hover:bg-white/5 cursor-pointer transition-colors items-center"
              >
                {/* Order ID */}
                <p className="text-xs font-mono text-gray-400 truncate group-hover:text-white transition-colors">{order.id}</p>

                {/* Customer */}
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-[9px] font-bold shrink-0">
                    {order.user?.name?.[0]?.toUpperCase() || "?"}
                  </div>
                  <p className="text-xs text-gray-300 truncate">{order.user?.name}</p>
                </div>

                {/* Email */}
                <p className="text-xs text-gray-500 truncate">{order.user?.email}</p>

                {/* Total */}
                <p className="text-xs font-bold text-white">₹{order.totalAmount?.toLocaleString()}</p>

                {/* Status */}
                <div><StatusBadge status={order.status} /></div>

                {/* Date */}
                <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        )}

        {/* Footer count */}
        {!loading && filtered.length > 0 && (
          <div className="px-5 py-3 border-t border-gray-800/60 flex items-center justify-between">
            <p className="text-xs text-gray-600">Showing {filtered.length} of {orders.length} orders</p>
          </div>
        )}
      </div>
    </div>
  )
}