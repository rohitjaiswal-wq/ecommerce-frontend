"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { getOrderById } from "@/services/order.service"
import ReturnTimeline from "../../../../components/orders//ReturnTimeline";
import Link from "next/link"
import { createReturnRequest } from "@/services/return.service";
const statusConfig = {
  PROCESSING: { color: "text-blue-400 bg-blue-500/10 border-blue-500/20", dot: "bg-blue-400" },
  PENDING: { color: "text-amber-400 bg-amber-500/10 border-amber-500/20", dot: "bg-amber-400" },
  PENDING_PAYMENT: { color: "text-orange-400 bg-orange-500/10 border-orange-500/20", dot: "bg-orange-400" },
  DELIVERED: { color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20", dot: "bg-emerald-400" },
  CANCELLED: { color: "text-red-400 bg-red-500/10 border-red-500/20", dot: "bg-red-400" },
  SHIPPED: { color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20", dot: "bg-indigo-400" },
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

export default function OrderDetailPage() {
  const params = useParams()
  const [order, setOrder] = useState(null)
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [reason, setReason] = useState("Damaged Product");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchOrder = async () => {
    try {
      const response = await getOrderById(params.id)
      console.log("ORDER RESPONSE:", response.order);
      setOrder(response.order)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    if (params.id) fetchOrder()
  }, [params.id])
  const handleReturn =
    async () => {

      try {

        setSubmitting(true);

        await createReturnRequest(

          order.id,

          reason,

          note

        );

        setShowReturnModal(false);

        setNote("");

        fetchOrder();

      }

      catch (error) {

        alert(

          error.response?.data?.message ||

          "Unable to create return request."

        );

      }

      finally {

        setSubmitting(false);

      }

    };
  if (!order) {
    return (
      <div className="bg-[#0a0a0a] min-h-screen py-12">
        <div className="max-w-2xl mx-auto px-6 space-y-4 animate-pulse">
          <div className="h-5 bg-[#111] rounded-full w-40" />
          <div className="h-32 bg-[#111] rounded-2xl" />
          <div className="h-28 bg-[#111] rounded-2xl" />
          <div className="h-24 bg-[#111] rounded-2xl" />
        </div>
      </div>
    )
  }

  const addr = order.address
  const hasReturnRequest =
    order.returnRequests?.length > 0;
  console.log("HAS RETURN:", hasReturnRequest);
  const deliveredDate =
    order.deliveredAt
      ? new Date(order.deliveredAt)
      : null;

  const today =
    new Date();

  const diffDays =
    deliveredDate
      ? Math.floor(
        (today - deliveredDate) /
        (1000 * 60 * 60 * 24)
      )
      : 999;

  const canReturn =
    order.status === "DELIVERED" &&
    deliveredDate &&
    diffDays <= 7 &&
    !hasReturnRequest;

  return (
    <div className="bg-[#0a0a0a] min-h-screen py-12">
      <div className="max-w-2xl mx-auto px-6">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-600 mb-8">
          <Link href="/dashboard" className="hover:text-gray-400 transition-colors">Account</Link>
          <span>/</span>
          <Link href="/dashboard/orders" className="hover:text-gray-400 transition-colors">Orders</Link>
          <span>/</span>
          <span className="text-gray-500 truncate max-w-[140px]">{order.id}</span>
        </div>

        {/* Header */}
        <div className="mb-8">
          <p className="text-xs text-gray-500 uppercase tracking-[3px] font-medium mb-2">Order</p>
          <h1 className="text-2xl font-bold text-white">Order Details</h1>
        </div>

        {/* ── Order summary card ───────────────────────────────────── */}
        <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden mb-5">
          <div className="px-5 py-4 border-b border-gray-800/60">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Summary</p>
          </div>
          <div className="p-5 space-y-4">

            {/* Order ID */}
            <div className="flex items-start justify-between gap-4">
              <span className="text-xs text-gray-600 uppercase tracking-wider pt-0.5">Order ID</span>
              <span className="text-xs font-mono text-gray-300 text-right break-all max-w-[280px]">{order.id}</span>
            </div>

            {/* Status */}
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs text-gray-600 uppercase tracking-wider">Status</span>
              <StatusBadge status={order.status} />
            </div>

            {/* Total */}
            <div className="flex items-center justify-between gap-4 pt-3 border-t border-gray-800/60">
              <span className="text-sm font-semibold text-white">Total</span>
              <span className="text-xl font-black text-white">₹{order.totalAmount?.toLocaleString()}</span>
            </div>
          </div>
        </div>
        {/* ──return  summary card ───────────────────────────────────── */}
        <div className="bg-[#111] border border-gray-800/60 rounded-2xl p-5 mb-5">

          <h2 className="text-white font-semibold mb-4">

            Return

          </h2>

          {
            canReturn ? (

              <button
                disabled={!canReturn}
                onClick={() => setShowReturnModal(true)}
                className={`px-5 py-3 rounded-xl transition

    ${canReturn
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-gray-700 cursor-not-allowed opacity-60"
                  }
  `}
              >
                {hasReturnRequest
                  ? "Return Requested"
                  : "Return Order"}
              </button>

            ) : hasReturnRequest ? (

              <div className="inline-flex items-center px-4 py-3 rounded-xl bg-blue-600/20 border border-blue-500 text-blue-300">

                Return Status: {order.returnRequests[0].status}

              </div>

            ) : order.status === "DELIVERED" ? (

              <div className="text-yellow-400">

                Return window expired

              </div>

            ) : (

              <div className="text-gray-500">

                Return available after delivery

              </div>

            )
          }

        </div>
        {
          hasReturnRequest && (

            <ReturnTimeline

              order={order}

              request={order.returnRequests[0]}

            />

          )
        }

        {/* ── Shipping address ─────────────────────────────────────── */}
        <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden mb-5">
          <div className="px-5 py-4 border-b border-gray-800/60">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Shipping Address</p>
          </div>
          <div className="p-5">
            {addr ? (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-[#0d0d0d] border border-gray-800 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-gray-500">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                </div>
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-white">{addr.fullName}</p>
                  {addr.addressLine1 && <p className="text-xs text-gray-400">{addr.addressLine1}</p>}
                  {addr.city && <p className="text-xs text-gray-400">{addr.city}</p>}
                  {addr.state && <p className="text-xs text-gray-400">{addr.state}</p>}
                  {addr.country && <p className="text-xs text-gray-500">{addr.country}{addr.postalCode ? ` — ${addr.postalCode}` : ""}</p>}
                  {addr.phone && <p className="text-xs text-gray-500 pt-1">{addr.phone}</p>}
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-600">No address on record</p>
            )}
          </div>
        </div>

        {/* ── Items ────────────────────────────────────────────────── */}
        <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-800/60 flex items-center justify-between">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Items</p>
            <span className="text-xs text-gray-600">{order.items.length} {order.items.length === 1 ? "item" : "items"}</span>
          </div>

          <div className="divide-y divide-gray-800/60">
            {order.items.map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-5">

                {/* Thumbnail */}
                <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#0d0d0d] border border-gray-800 shrink-0">
                  {item.product?.thumbnail ? (
                    <img
                      src={item.product.thumbnail}
                      alt={item.product.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-700">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                        <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M21 15l-5-5L5 21" />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{item.product?.title}</p>
                  {item.variant?.sku && (
                    <p className="text-xs text-gray-600 mt-0.5">SKU: {item.variant.sku}</p>
                  )}
                  <p className="text-xs text-gray-500 mt-0.5">Qty: {item.quantity}</p>
                </div>

                {/* Price */}
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-white">₹{(item.price * item.quantity).toLocaleString()}</p>
                  <p className="text-xs text-gray-600 mt-0.5">₹{item.price} each</p>
                </div>

              </div>
            ))}
          </div>

          {/* Total footer */}
          <div className="px-5 py-4 border-t border-gray-800/60 flex items-center justify-between bg-[#0d0d0d]">
            <span className="text-sm text-gray-400">Order Total</span>
            <span className="text-base font-bold text-white">₹{order.totalAmount?.toLocaleString()}</span>
          </div>
        </div>

        {/* Back link */}
        <div className="mt-6">
          <Link
            href="/dashboard/orders"
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to Orders
          </Link>
        </div>

      </div>
      {
        showReturnModal && (

          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

            <div className="bg-[#111] rounded-2xl w-full max-w-md p-6">

              <h2 className="text-xl font-bold text-white mb-5">

                Return Order

              </h2>

              <label className="text-sm text-gray-400">

                Reason

              </label>

              <select

                value={reason}

                onChange={(e) => setReason(e.target.value)}

                className="w-full mt-2 mb-4 bg-[#1a1a1a] border border-gray-700 rounded-lg p-3 text-white"

              >

                <option>

                  Damaged Product

                </option>

                <option>

                  Wrong Product

                </option>

                <option>

                  Quality Issue

                </option>

                <option>

                  Other

                </option>

              </select>

              <label className="text-sm text-gray-400">

                Note

              </label>

              <textarea

                value={note}

                onChange={(e) => setNote(e.target.value)}

                rows={4}

                className="w-full mt-2 bg-[#1a1a1a] border border-gray-700 rounded-lg p-3 text-white"

              />

              <div className="flex justify-end gap-3 mt-6">

                <button

                  onClick={() =>

                    setShowReturnModal(false)

                  }

                  className="px-4 py-2 bg-gray-700 rounded-lg"

                >

                  Cancel

                </button>

                <button

                  onClick={handleReturn}

                  disabled={submitting}

                  className="px-5 py-2 bg-red-600 rounded-lg"

                >

                  {

                    submitting

                      ?

                      "Submitting..."

                      :

                      "Submit"

                  }

                </button>

              </div>

            </div>

          </div>

        )
      }

    </div>
  )
}