// "use client"

// import {
//   useEffect,
//   useState
// } from "react"

// import {
//   useParams
// } from "next/navigation"

// import {

//   getAdminOrderById,

//   updateOrderStatus

// } from "@/services/admin-order.service"

// export default function AdminOrderDetailPage() {

//   const params =
//     useParams()

//   const [order,
//     setOrder] =
//     useState(null)

//   const [status,
//     setStatus] =
//     useState("")

//   const fetchOrder =
//     async () => {

//       try {

//         const response =
//           await getAdminOrderById(
//             params.id
//           )

//         setOrder(
//           response.order
//         )

//         setStatus(
//           response.order.status
//         )

//       } catch (error) {

//         console.log(error)
//       }
//     }

//   useEffect(() => {

//     if (
//       params.id
//     ) {

//       fetchOrder()
//     }

//   }, [params.id])

//   const handleUpdateStatus =
//     async () => {

//       try {

//         await updateOrderStatus(

//           params.id,

//           status

//         )

//         alert(
//           "Order status updated successfully"
//         )

//         fetchOrder()

//       } catch (error) {

//         console.log(error)

//         alert(
//           "Failed to update status"
//         )
//       }
//     }

//   if (!order) {

//     return (

//       <div>

//         Loading...

//       </div>

//     )
//   }

//   return (

//     <div>

//       <h1 className="text-4xl font-bold mb-8">

//         Order Details

//       </h1>

//       {/* ORDER INFO */}

//       <div className="bg-white text-black rounded-lg p-6 mb-6">

//         <h2 className="text-2xl font-bold mb-4">

//           Order Information

//         </h2>

//         <p>

//           <strong>
//             Order ID:
//           </strong>

//           {" "}

//           {order.id}

//         </p>

//         <p className="mt-2">

//           <strong>
//             Status:
//           </strong>

//           {" "}

//           {order.status}

//         </p>

//         <p className="mt-2">

//           <strong>
//             Total Amount:
//           </strong>

//           {" "}

//           ₹{order.totalAmount}

//         </p>

//         <p className="mt-2">

//           <strong>
//             Order Date:
//           </strong>

//           {" "}

//           {
//             new Date(
//               order.createdAt
//             ).toLocaleString()
//           }

//         </p>

//       </div>

//       {/* CUSTOMER */}

//       <div className="bg-white text-black rounded-lg p-6 mb-6">

//         <h2 className="text-2xl font-bold mb-4">

//           Customer Information

//         </h2>

//         <p>

//           <strong>
//             Name:
//           </strong>

//           {" "}

//           {order.user.name}

//         </p>

//         <p className="mt-2">

//           <strong>
//             Email:
//           </strong>

//           {" "}

//           {order.user.email}

//         </p>

//       </div>

//       {/* ADDRESS */}

//       <div className="bg-white text-black rounded-lg p-6 mb-6">

//         <h2 className="text-2xl font-bold mb-4">

//           Shipping Address

//         </h2>

//         <p>

//           {
//             order.address
//               ?.fullName
//           }

//         </p>

//         <p>

//           {
//             order.address
//               ?.addressLine1
//           }

//         </p>

//         {
//           order.address
//             ?.addressLine2 && (

//             <p>

//               {
//                 order.address
//                   .addressLine2
//               }

//             </p>

//           )
//         }

//         <p>

//           {
//             order.address
//               ?.city
//           }

//           ,

//           {
//             order.address
//               ?.state
//           }

//         </p>

//         <p>

//           {
//             order.address
//               ?.postalCode
//           }

//         </p>

//         <p>

//           {
//             order.address
//               ?.country
//           }

//         </p>

//       </div>

//       {/* PRODUCTS */}

//       <div className="bg-white text-black rounded-lg p-6 mb-6">

//         <h2 className="text-2xl font-bold mb-4">

//           Order Items

//         </h2>

//         <table className="w-full">

//           <thead>

//             <tr className="border-b">

//               <th className="text-left p-3">

//                 Product

//               </th>

//               <th className="text-left p-3">

//                 SKU

//               </th>

//               <th className="text-left p-3">

//                 Qty

//               </th>

//               <th className="text-left p-3">

//                 Price

//               </th>

//             </tr>

//           </thead>

//           <tbody>

//             {
//               order.items.map(
//                 (item) => (

//                   <tr
//                     key={item.id}
//                     className="border-b"
//                   >

//                     <td className="p-3">

//                       {
//                         item.product
//                           ?.title
//                       }

//                     </td>

//                     <td className="p-3">

//                       {
//                         item.variant
//                           ?.sku ||
//                         "-"
//                       }

//                     </td>

//                     <td className="p-3">

//                       {
//                         item.quantity
//                       }

//                     </td>

//                     <td className="p-3">

//                       ₹
//                       {
//                         item.price
//                       }

//                     </td>

//                   </tr>

//                 )
//               )
//             }

//           </tbody>

//         </table>

//       </div>

//       {/* STATUS UPDATE */}

//       <div className="bg-white text-black rounded-lg p-6">

//         <h2 className="text-2xl font-bold mb-4">

//           Update Status

//         </h2>

//         <div className="flex gap-4 items-center">

//           <select
//             value={status}
//             onChange={(e) =>
//               setStatus(
//                 e.target.value
//               )
//             }
//             className="border p-3 rounded"
//           >

//             <option value="PENDING">
//               PENDING
//             </option>

//             <option value="PROCESSING">
//               PROCESSING
//             </option>

//             <option value="SHIPPED">
//               SHIPPED
//             </option>

//             <option value="DELIVERED">
//               DELIVERED
//             </option>

//             <option value="CANCELLED">
//               CANCELLED
//             </option>

//           </select>

//           <button
//             onClick={
//               handleUpdateStatus
//             }
//             className="bg-black text-white px-6 py-3 rounded"
//           >

//             Update Status

//           </button>

//         </div>

//       </div>

//     </div>
//   )
// }











"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { getAdminOrderById, updateOrderStatus } from "@/services/admin-order.service"

const statusConfig = {
  PROCESSING:      { color: "text-blue-400 bg-blue-500/10 border-blue-500/20",         dot: "bg-blue-400" },
  PENDING:         { color: "text-amber-400 bg-amber-500/10 border-amber-500/20",       dot: "bg-amber-400" },
  PENDING_PAYMENT: { color: "text-orange-400 bg-orange-500/10 border-orange-500/20",    dot: "bg-orange-400" },
  DELIVERED:       { color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20", dot: "bg-emerald-400" },
  CANCELLED:       { color: "text-red-400 bg-red-500/10 border-red-500/20",             dot: "bg-red-400" },
  SHIPPED:         { color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",    dot: "bg-indigo-400" },
}

function StatusBadge({ status }) {
  const cfg = statusConfig[status] || { color: "text-gray-400 bg-gray-800 border-gray-700", dot: "bg-gray-400" }
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border ${cfg.color}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {status}
    </span>
  )
}

function CardSection({ title, icon, children }) {
  return (
    <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">
      <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-800/60">
        <div className="w-7 h-7 bg-[#0d0d0d] border border-gray-800 rounded-lg flex items-center justify-center shrink-0">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-gray-500">
            {icon}
          </svg>
        </div>
        <h2 className="text-sm font-semibold text-white">{title}</h2>
      </div>
      <div className="p-6">{children}</div>
    </div>
  )
}

function InfoRow({ label, value, mono }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5 border-b border-gray-800/40 last:border-0">
      <span className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider pt-0.5 shrink-0">
        {label}
      </span>

      <div
        className={`text-xs text-right ${
          mono
            ? "font-mono text-gray-300"
            : "text-gray-300"
        }`}
      >
        {value}
      </div>
    </div>
  )
}

export default function AdminOrderDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [order, setOrder] = useState(null)
  const [status, setStatus] = useState("")
  const [updating, setUpdating] = useState(false)

  const fetchOrder = async () => {
    try {
      const response = await getAdminOrderById(params.id)
      setOrder(response.order)
      setStatus(response.order.status)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    if (params.id) fetchOrder()
  }, [params.id])

  const handleUpdateStatus = async () => {
    try {
      setUpdating(true)
      await updateOrderStatus(params.id, status)
      alert("Order status updated successfully")
      fetchOrder()
    } catch (error) {
      console.log(error)
      alert("Failed to update status")
    } finally {
      setUpdating(false)
    }
  }

  if (!order) {
    return (
      <div className="text-white space-y-4 animate-pulse">
        <div className="h-5 bg-[#111] rounded-full w-40" />
        <div className="h-36 bg-[#111] rounded-2xl" />
        <div className="h-28 bg-[#111] rounded-2xl" />
        <div className="h-28 bg-[#111] rounded-2xl" />
      </div>
    )
  }

  const addr = order.address
  const itemsTotal = order.items?.reduce((sum, i) => sum + i.price * i.quantity, 0) || 0

  return (
    <div className="text-white">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <button onClick={() => router.push("/admin/orders")}
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-white transition-colors mb-3">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Back to Orders
          </button>
          <p className="text-xs text-gray-500 uppercase tracking-[3px] font-medium mb-1">Admin / Orders</p>
          <h1 className="text-2xl font-bold text-white">Order Details</h1>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className="grid grid-cols-3 gap-5">

        {/* ── LEFT COLUMN (2/3) ──────────────────────────────── */}
        <div className="col-span-2 space-y-5">

          {/* Order info */}
          <CardSection title="Order Information"
            icon={<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2"/>}>
            <div>
              <InfoRow label="Order ID"    value={order.id}                                        mono />
              <InfoRow label="Status"      value={<StatusBadge status={order.status} />} />
              <InfoRow label="Total"       value={`₹${order.totalAmount?.toLocaleString()}`} />
              <InfoRow label="Order Date"  value={new Date(order.createdAt).toLocaleString()} />
            </div>
          </CardSection>

          {/* Order items */}
          <CardSection title="Order Items"
            icon={<><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></>}>

            {/* Table header */}
            <div className="grid grid-cols-[1fr_0.7fr_0.4fr_0.6fr] gap-3 pb-3 mb-1 border-b border-gray-800/60">
              {["Product","SKU","Qty","Price"].map(h => (
                <p key={h} className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider">{h}</p>
              ))}
            </div>

            {/* Rows */}
            <div className="divide-y divide-gray-800/40">
              {order.items.map(item => (
                <div key={item.id} className="grid grid-cols-[1fr_0.7fr_0.4fr_0.6fr] gap-3 py-3.5 items-center">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg overflow-hidden bg-[#0d0d0d] border border-gray-800 shrink-0">
                      {item.product?.thumbnail
                        ? <img src={item.product.thumbnail} alt={item.product.title} className="w-full h-full object-cover" />
                        : <div className="w-full h-full flex items-center justify-center text-gray-700">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M21 15l-5-5L5 21"/></svg>
                          </div>
                      }
                    </div>
                    <p className="text-xs font-medium text-white truncate">{item.product?.title}</p>
                  </div>
                  <p className="text-xs font-mono text-gray-500">{item.variant?.sku || "—"}</p>
                  <p className="text-xs text-gray-300">×{item.quantity}</p>
                  <div>
                    <p className="text-xs font-bold text-white">₹{(item.price * item.quantity).toLocaleString()}</p>
                    <p className="text-[10px] text-gray-600">₹{item.price} each</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Total footer */}
            <div className="flex items-center justify-between pt-4 mt-2 border-t border-gray-800/60">
              <span className="text-xs text-gray-500">Order Total</span>
              <span className="text-base font-black text-white">₹{order.totalAmount?.toLocaleString()}</span>
            </div>
          </CardSection>

        </div>

        {/* ── RIGHT COLUMN (1/3) ─────────────────────────────── */}
        <div className="space-y-5">

          {/* Update status */}
          <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">
            <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-800/60">
              <div className="w-7 h-7 bg-[#0d0d0d] border border-gray-800 rounded-lg flex items-center justify-center shrink-0">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-gray-500">
                  <polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/>
                  <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
                </svg>
              </div>
              <h2 className="text-sm font-semibold text-white">Update Status</h2>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-[10px] font-semibold text-gray-600 uppercase tracking-wider mb-2">New Status</label>
                <select
                  value={status}
                  onChange={e => setStatus(e.target.value)}
                  className="w-full bg-black/40 border border-gray-700 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10 rounded-xl px-4 py-3 text-sm text-white outline-none transition-all appearance-none cursor-pointer"
                >
                  <option value="PENDING">PENDING</option>
                  <option value="PROCESSING">PROCESSING</option>
                  <option value="SHIPPED">SHIPPED</option>
                  <option value="DELIVERED">DELIVERED</option>
                  <option value="CANCELLED">CANCELLED</option>
                </select>
              </div>

              {/* Preview badge */}
              <div className="flex items-center justify-between p-3 bg-black/20 rounded-xl border border-gray-800">
                <span className="text-xs text-gray-600">Preview</span>
                <StatusBadge status={status} />
              </div>

              <button
                onClick={handleUpdateStatus}
                disabled={updating || status === order.status}
                className="w-full flex items-center justify-center gap-2 bg-white text-black py-3 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-all hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 cursor-pointer"
              >
                {updating ? (
                  <>
                    <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
                    Updating...
                  </>
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                    {status === order.status ? "No Change" : "Update Status"}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Customer info */}
          <CardSection title="Customer"
            icon={<><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold shrink-0">
                {order.user?.name?.[0]?.toUpperCase() || "?"}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">{order.user?.name}</p>
                <p className="text-xs text-gray-500 truncate">{order.user?.email}</p>
              </div>
            </div>
          </CardSection>

          {/* Shipping address */}
          <CardSection title="Shipping Address"
            icon={<><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></>}>
            {addr ? (
              <div className="space-y-1">
                <p className="text-sm font-semibold text-white">{addr.fullName}</p>
                {addr.addressLine1 && <p className="text-xs text-gray-400">{addr.addressLine1}</p>}
                {addr.addressLine2 && <p className="text-xs text-gray-400">{addr.addressLine2}</p>}
                <p className="text-xs text-gray-400">{[addr.city, addr.state].filter(Boolean).join(", ")}</p>
                {addr.postalCode && <p className="text-xs text-gray-500">{addr.postalCode}</p>}
                {addr.country && <p className="text-xs text-gray-500">{addr.country}</p>}
              </div>
            ) : <p className="text-xs text-gray-600">No address on record</p>}
          </CardSection>

        </div>
      </div>
    </div>
  )
}