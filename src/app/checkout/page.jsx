// "use client"

// import { useEffect, useState } from "react"
// import { getCart } from "@/services/cart.service"
// import { getAddresses } from "@/services/address.service"
// import { createOrder } from "@/services/order.service"
// import { useRouter } from "next/navigation"
// import { createPaymentSession } from "@/services/payment.service"

// export default function CheckoutPage() {
//   const router = useRouter()
//   const [cart, setCart] = useState(null)
//   const [addresses, setAddresses] = useState([])
//   const [selectedAddress, setSelectedAddress] = useState("")
//   const [placing, setPlacing] = useState(false)

//   const fetchData = async () => {
//     try {
//       const [cartResponse, addressResponse] = await Promise.all([getCart(), getAddresses()])
//       setCart(cartResponse.cart)
//       setAddresses(addressResponse.addresses)
//       const defaultAddress = addressResponse.addresses.find((a) => a.isDefault)
//       if (defaultAddress) setSelectedAddress(defaultAddress.id)
//     } catch (error) {
//       console.log(error)
//     }
//   }

//   useEffect(() => { fetchData() }, [])

//   const handlePlaceOrder = async () => {
//     try {
//       setPlacing(true)
//       const response = await createPaymentSession(selectedAddress)
//       const paymentUrl = response.juspay?.payment_links?.web
//       if (!paymentUrl) {
//         alert("Payment URL not found")
//         return
//       }
//       window.location.href = paymentUrl
//     } catch (error) {
//       console.log(error)
//       alert("Failed to initiate payment")
//     } finally {
//       setPlacing(false)
//     }
//   }

//   const total = cart?.items?.reduce((sum, item) => {
//     const price = item.variant?.price > 0 ? item.variant.price : item.product.price
//     return sum + price * item.quantity
//   }, 0) || 0

//   const itemCount = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0

//   return (
//     <div className="bg-[#0a0a0a] min-h-screen">
//       <div className="max-w-7xl mx-auto px-6 py-12">

//         {/* Header */}
//         <div className="mb-10">
//           <p className="text-xs text-gray-500 uppercase tracking-[3px] font-medium mb-2">Final Step</p>
//           <h1 className="text-3xl font-bold text-white">Checkout</h1>
//         </div>

//         {/* Progress steps */}
//         <div className="flex items-center gap-3 mb-12">
//           {[
//             { step: 1, label: "Cart", done: true },
//             { step: 2, label: "Address", active: true },
//             { step: 3, label: "Payment", done: false },
//           ].map((s, i, arr) => (
//             <div key={s.step} className="flex items-center gap-3">
//               <div className="flex items-center gap-2">
//                 <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
//                   s.done
//                     ? "bg-emerald-500/20 border border-emerald-500/40 text-emerald-400"
//                     : s.active
//                     ? "bg-white text-black"
//                     : "bg-[#111] border border-gray-800 text-gray-600"
//                 }`}>
//                   {s.done ? (
//                     <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
//                       <path d="M20 6L9 17l-5-5" />
//                     </svg>
//                   ) : s.step}
//                 </div>
//                 <span className={`text-sm font-medium ${s.active ? "text-white" : s.done ? "text-gray-500" : "text-gray-700"}`}>
//                   {s.label}
//                 </span>
//               </div>
//               {i < arr.length - 1 && <div className="w-8 h-px bg-gray-800" />}
//             </div>
//           ))}
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

//           {/* ── LEFT: Shipping Address ──────────────────────────────── */}
//           <div className="lg:col-span-3 space-y-5">
//             <div className="flex items-center justify-between mb-2">
//               <h2 className="text-base font-semibold text-white">Shipping Address</h2>
//               <span className="text-xs text-gray-600">{addresses.length} saved</span>
//             </div>

//             {addresses.length === 0 ? (
//               <div className="flex flex-col items-center justify-center py-16 bg-[#111] border border-dashed border-gray-800 rounded-2xl text-center">
//                 <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-gray-700 mb-3">
//                   <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
//                   <circle cx="12" cy="9" r="2.5"/>
//                 </svg>
//                 <p className="text-sm text-gray-500">No saved addresses found</p>
//               </div>
//             ) : (
//               <div className="space-y-3">
//                 {addresses.map((address) => {
//                   const selected = selectedAddress === address.id
//                   return (
//                     <label
//                       key={address.id}
//                       className={`flex items-start gap-4 p-5 rounded-2xl border cursor-pointer transition-all duration-200 ${
//                         selected
//                           ? "bg-indigo-500/10 border-indigo-500/40"
//                           : "bg-[#111] border-gray-800 hover:border-gray-700"
//                       }`}
//                     >
//                       {/* Custom radio */}
//                       <div className="mt-0.5 shrink-0">
//                         <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
//                           selected ? "border-indigo-500 bg-indigo-500/20" : "border-gray-700"
//                         }`}>
//                           {selected && <div className="w-2 h-2 rounded-full bg-indigo-400" />}
//                         </div>
//                       </div>

//                       <input
//                         type="radio"
//                         name="address"
//                         checked={selected}
//                         onChange={() => setSelectedAddress(address.id)}
//                         className="sr-only"
//                       />

//                       <div className="flex-1 min-w-0">
//                         <div className="flex items-center gap-2 mb-1">
//                           <p className="text-sm font-semibold text-white">{address.fullName}</p>
//                           {address.isDefault && (
//                             <span className="text-[10px] font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full">
//                               Default
//                             </span>
//                           )}
//                         </div>
//                         <p className="text-xs text-gray-500 leading-relaxed">
//                           {[address.addressLine1, address.addressLine2, address.city, address.state, address.pincode].filter(Boolean).join(", ")}
//                         </p>
//                         {address.phone && (
//                           <p className="text-xs text-gray-600 mt-1">{address.phone}</p>
//                         )}
//                       </div>

//                       {selected && (
//                         <div className="shrink-0">
//                           <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-indigo-400">
//                             <path d="M20 6L9 17l-5-5" />
//                           </svg>
//                         </div>
//                       )}
//                     </label>
//                   )
//                 })}
//               </div>
//             )}
//           </div>

//           {/* ── RIGHT: Order Summary ────────────────────────────────── */}
//           <div className="lg:col-span-2 sticky top-24">
//             <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">

//               {/* Summary header */}
//               <div className="px-6 py-5 border-b border-gray-800/60">
//                 <h2 className="text-sm font-semibold text-white">
//                   Order Summary
//                   <span className="ml-2 text-xs text-gray-500 font-normal">({itemCount} {itemCount === 1 ? "item" : "items"})</span>
//                 </h2>
//               </div>

//               {/* Items */}
//               <div className="px-6 py-4 space-y-4 max-h-64 overflow-y-auto">
//                 {cart?.items?.map((item) => {
//                   const price = item.variant?.price > 0 ? item.variant.price : item.product.price
//                   return (
//                     <div key={item.id} className="flex items-center gap-3">
//                       {/* Mini thumbnail */}
//                       <div className="w-10 h-10 rounded-lg overflow-hidden bg-[#0d0d0d] border border-gray-800 shrink-0">
//                         {item.product.thumbnail ? (
//                           <img src={item.product.thumbnail} alt={item.product.title} className="w-full h-full object-cover" />
//                         ) : (
//                           <div className="w-full h-full flex items-center justify-center text-gray-700">
//                             <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
//                               <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M21 15l-5-5L5 21" />
//                             </svg>
//                           </div>
//                         )}
//                       </div>
//                       <div className="flex-1 min-w-0">
//                         <p className="text-xs font-medium text-white truncate">{item.product.title}</p>
//                         <p className="text-[10px] text-gray-600 mt-0.5">Qty: {item.quantity}</p>
//                       </div>
//                       <span className="text-xs font-semibold text-gray-300 shrink-0">
//                         ₹{(price * item.quantity).toLocaleString()}
//                       </span>
//                     </div>
//                   )
//                 })}
//               </div>

//               {/* Totals */}
//               <div className="px-6 py-4 border-t border-gray-800/60 space-y-3">
//                 <div className="flex justify-between text-xs text-gray-400">
//                   <span>Subtotal</span>
//                   <span>₹{total.toLocaleString()}</span>
//                 </div>
//                 <div className="flex justify-between text-xs text-gray-400">
//                   <span>Shipping</span>
//                   <span className="text-emerald-400">Free</span>
//                 </div>
//                 <div className="flex justify-between text-xs text-gray-400">
//                   <span>Tax</span>
//                   <span>Included</span>
//                 </div>
//               </div>

//               <div className="px-6 py-4 border-t border-gray-800/60">
//                 <div className="flex justify-between items-center mb-5">
//                   <span className="text-sm font-semibold text-white">Total</span>
//                   <span className="text-2xl font-black text-white">₹{total.toLocaleString()}</span>
//                 </div>

//                 {/* Place Order button */}
//                 <button
//                   onClick={handlePlaceOrder}
//                   disabled={!selectedAddress || placing}
//                   className="w-full flex items-center justify-center gap-2 bg-white text-black py-3.5 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-white/10 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
//                 >
//                   {placing ? (
//                     <>
//                       <svg className="animate-spin" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                         <path d="M21 12a9 9 0 1 1-6.219-8.56" />
//                       </svg>
//                       Processing...
//                     </>
//                   ) : (
//                     <>
//                       <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                         <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
//                         <line x1="1" y1="10" x2="23" y2="10"/>
//                       </svg>
//                       Place Order
//                     </>
//                   )}
//                 </button>

//                 {!selectedAddress && (
//                   <p className="text-[11px] text-amber-500/80 text-center mt-3 flex items-center justify-center gap-1">
//                     <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                       <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
//                       <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
//                     </svg>
//                     Please select a shipping address
//                   </p>
//                 )}

//                 {/* Security note */}
//                 <div className="flex items-center justify-center gap-1.5 mt-4 text-[10px] text-gray-600">
//                   <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                     <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
//                     <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
//                   </svg>
//                   Secured by 256-bit SSL encryption
//                 </div>
//               </div>
//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   )
// }

"use client"

import { useEffect, useState } from "react"
import { getCart } from "@/services/cart.service"
import { getAddresses, createAddress } from "@/services/address.service"
import { createOrder } from "@/services/order.service"
import { useRouter } from "next/navigation"
import { createPaymentSession } from "@/services/payment.service"

const emptyForm = {
  fullName: "", phone: "", addressLine1: "", addressLine2: "",
  city: "", state: "", country: "", postalCode: "", isDefault: false,
}

const inputCls = "w-full bg-black/40 border border-gray-700 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition-all"

export default function CheckoutPage() {
  const router = useRouter()
  const [cart, setCart] = useState(null)
  const [addresses, setAddresses] = useState([])
  const [selectedAddress, setSelectedAddress] = useState("")
  const [placing, setPlacing] = useState(false)

  // Add address inline state
  const [showAddForm, setShowAddForm] = useState(false)
  const [savingAddress, setSavingAddress] = useState(false)
  const [formData, setFormData] = useState(emptyForm)

  const fetchData = async () => {
    try {
      const [cartResponse, addressResponse] = await Promise.all([getCart(), getAddresses()])
      setCart(cartResponse.cart)
      const addrs = addressResponse.addresses
      setAddresses(addrs)
      const defaultAddress = addrs.find((a) => a.isDefault)
      if (defaultAddress) setSelectedAddress(defaultAddress.id)
      // If no addresses, open the form automatically
      if (addrs.length === 0) setShowAddForm(true)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => { fetchData() }, [])

  const handlePlaceOrder = async () => {
    try {
      setPlacing(true)
      const response = await createPaymentSession(selectedAddress)
      const paymentUrl = response.juspay?.payment_links?.web
      if (!paymentUrl) { alert("Payment URL not found"); return }
      window.location.href = paymentUrl
    } catch (error) {
        console.log(
    "FULL ERROR:"
  )

  console.log(error)

  console.log(
    error.response?.data
  )
      alert("Failed to initiate payment")
    } finally {
      setPlacing(false)
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({ ...prev, [name]: type === "checkbox" ? checked : value }))
  }

  const handleSaveAddress = async () => {
    if (!formData.fullName || !formData.addressLine1 || !formData.city) {
      alert("Please fill in required fields: Name, Address, City")
      return
    }
    try {
      setSavingAddress(true)
      await createAddress(formData)
      setFormData(emptyForm)
      setShowAddForm(false)
      await fetchData()
    } catch (error) {
      console.log(error)
      alert("Failed to save address")
    } finally {
      setSavingAddress(false)
    }
  }

  const total = cart?.items?.reduce((sum, item) => {
    const price = item.variant?.price > 0 ? item.variant.price : item.product.price
    return sum + price * item.quantity
  }, 0) || 0

  const itemCount = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Header */}
        <div className="mb-10">
          <p className="text-xs text-gray-500 uppercase tracking-[3px] font-medium mb-2">Final Step</p>
          <h1 className="text-3xl font-bold text-white">Checkout</h1>
        </div>

        {/* Progress steps */}
        <div className="flex items-center gap-3 mb-12">
          {[
            { step: 1, label: "Cart", done: true },
            { step: 2, label: "Address", active: true },
            { step: 3, label: "Payment", done: false },
          ].map((s, i, arr) => (
            <div key={s.step} className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  s.done ? "bg-emerald-500/20 border border-emerald-500/40 text-emerald-400"
                  : s.active ? "bg-white text-black"
                  : "bg-[#111] border border-gray-800 text-gray-600"
                }`}>
                  {s.done ? (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
                  ) : s.step}
                </div>
                <span className={`text-sm font-medium ${s.active ? "text-white" : s.done ? "text-gray-500" : "text-gray-700"}`}>{s.label}</span>
              </div>
              {i < arr.length - 1 && <div className="w-8 h-px bg-gray-800" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

          {/* ── LEFT: Shipping Address ─────────────────────────── */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-white">Shipping Address</h2>
              {!showAddForm && (
                <button onClick={() => setShowAddForm(true)}
                  className="flex items-center gap-1.5 text-xs font-medium text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/15 border border-indigo-500/20 px-3 py-1.5 rounded-lg transition-all">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
                  Add New Address
                </button>
              )}
            </div>

            {/* Existing addresses */}
            {addresses.length > 0 && !showAddForm && (
              <div className="space-y-3">
                {addresses.map((address) => {
                  const selected = selectedAddress === address.id
                  return (
                    <label key={address.id}
                      className={`flex items-start gap-4 p-5 rounded-2xl border cursor-pointer transition-all duration-200 ${
                        selected ? "bg-indigo-500/10 border-indigo-500/40" : "bg-[#111] border-gray-800 hover:border-gray-700"
                      }`}>
                      <div className="mt-0.5 shrink-0">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                          selected ? "border-indigo-500 bg-indigo-500/20" : "border-gray-700"
                        }`}>
                          {selected && <div className="w-2 h-2 rounded-full bg-indigo-400" />}
                        </div>
                      </div>
                      <input type="radio" name="address" checked={selected} onChange={() => setSelectedAddress(address.id)} className="sr-only" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-sm font-semibold text-white">{address.fullName}</p>
                          {address.isDefault && (
                            <span className="text-[10px] font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full">Default</span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 leading-relaxed">
                          {[address.addressLine1, address.addressLine2, address.city, address.state, address.postalCode].filter(Boolean).join(", ")}
                        </p>
                        {address.phone && <p className="text-xs text-gray-600 mt-1">{address.phone}</p>}
                      </div>
                      {selected && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-indigo-400 shrink-0">
                          <path d="M20 6L9 17l-5-5"/>
                        </svg>
                      )}
                    </label>
                  )
                })}
              </div>
            )}

            {/* ── Inline Add Address Form ───────────────────────── */}
            {showAddForm && (
              <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-800/60">
                  <div>
                    <h3 className="text-sm font-semibold text-white">Add New Address</h3>
                    <p className="text-xs text-gray-500 mt-0.5">Fill in your delivery details</p>
                  </div>
                  {addresses.length > 0 && (
                    <button onClick={() => { setShowAddForm(false); setFormData(emptyForm) }}
                      className="p-1.5 hover:bg-gray-800 rounded-lg transition-colors text-gray-500 hover:text-white">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 6L6 18M6 6l12 12"/>
                      </svg>
                    </button>
                  )}
                </div>

                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input name="fullName" placeholder="John Doe" value={formData.fullName} onChange={handleChange} className={inputCls} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Phone</label>
                      <input name="phone" placeholder="+91 98765 43210" value={formData.phone} onChange={handleChange} className={inputCls} />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                      Address Line 1 <span className="text-red-500">*</span>
                    </label>
                    <input name="addressLine1" placeholder="Street, Building, House No." value={formData.addressLine1} onChange={handleChange} className={inputCls} />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                      Address Line 2 <span className="text-gray-700 normal-case font-normal">(optional)</span>
                    </label>
                    <input name="addressLine2" placeholder="Apartment, Suite, Floor" value={formData.addressLine2} onChange={handleChange} className={inputCls} />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                        City <span className="text-red-500">*</span>
                      </label>
                      <input name="city" placeholder="Mumbai" value={formData.city} onChange={handleChange} className={inputCls} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider">State</label>
                      <input name="state" placeholder="Maharashtra" value={formData.state} onChange={handleChange} className={inputCls} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Country</label>
                      <input name="country" placeholder="India" value={formData.country} onChange={handleChange} className={inputCls} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Postal Code</label>
                      <input name="postalCode" placeholder="400001" value={formData.postalCode} onChange={handleChange} className={inputCls} />
                    </div>
                  </div>

                  {/* Default checkbox */}
                  <label className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                    formData.isDefault ? "bg-indigo-500/10 border-indigo-500/30" : "bg-black/20 border-gray-800 hover:border-gray-700"
                  }`}>
                    <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all shrink-0 ${
                      formData.isDefault ? "border-indigo-500 bg-indigo-500" : "border-gray-700"
                    }`}>
                      {formData.isDefault && (
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                          <path d="M20 6L9 17l-5-5"/>
                        </svg>
                      )}
                    </div>
                    <input type="checkbox" name="isDefault" checked={formData.isDefault} onChange={handleChange} className="sr-only" />
                    <div>
                      <p className="text-sm font-medium text-white">Set as default address</p>
                      <p className="text-xs text-gray-500">Used automatically for future orders</p>
                    </div>
                  </label>
                </div>

                <div className="flex gap-3 px-5 py-4 border-t border-gray-800/60">
                  {addresses.length > 0 && (
                    <button onClick={() => { setShowAddForm(false); setFormData(emptyForm) }}
                      className="flex-1 border border-gray-700 hover:border-gray-600 text-gray-400 hover:text-white py-3 rounded-xl text-sm font-medium transition-all">
                      Cancel
                    </button>
                  )}
                  <button onClick={handleSaveAddress} disabled={savingAddress}
                    className="flex-1 flex items-center justify-center gap-2 bg-white text-black py-3 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0">
                    {savingAddress ? (
                      <>
                        <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                        </svg>
                        Saving...
                      </>
                    ) : (
                      <>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M20 6L9 17l-5-5"/>
                        </svg>
                        Save & Use This Address
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* ── RIGHT: Order Summary ───────────────────────────── */}
          <div className="lg:col-span-2 sticky top-24">
            <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">

              <div className="px-6 py-5 border-b border-gray-800/60">
                <h2 className="text-sm font-semibold text-white">
                  Order Summary
                  <span className="ml-2 text-xs text-gray-500 font-normal">({itemCount} {itemCount === 1 ? "item" : "items"})</span>
                </h2>
              </div>

              <div className="px-6 py-4 space-y-4 max-h-64 overflow-y-auto">
                {cart?.items?.map((item) => {
                  const price = item.variant?.price > 0 ? item.variant.price : item.product.price
                  return (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden bg-[#0d0d0d] border border-gray-800 shrink-0">
                        {item.product.thumbnail ? (
                          <img src={item.product.thumbnail} alt={item.product.title} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-700">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M21 15l-5-5L5 21"/>
                            </svg>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-white truncate">{item.product.title}</p>
                        <p className="text-[10px] text-gray-600 mt-0.5">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-xs font-semibold text-gray-300 shrink-0">₹{(price * item.quantity).toLocaleString()}</span>
                    </div>
                  )
                })}
              </div>

              <div className="px-6 py-4 border-t border-gray-800/60 space-y-3">
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Subtotal</span><span>₹{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Shipping</span><span className="text-emerald-400">Free</span>
                </div>
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Tax</span><span>Included</span>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-gray-800/60">
                <div className="flex justify-between items-center mb-5">
                  <span className="text-sm font-semibold text-white">Total</span>
                  <span className="text-2xl font-black text-white">₹{total.toLocaleString()}</span>
                </div>

                <button onClick={handlePlaceOrder} disabled={!selectedAddress || placing}
                  className="w-full flex items-center justify-center gap-2 bg-white text-black py-3.5 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-white/10 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none">
                  {placing ? (
                    <>
                      <svg className="animate-spin" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                      </svg>
                      Processing...
                    </>
                  ) : (
                    <>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>
                      </svg>
                      Place Order
                    </>
                  )}
                </button>

                {!selectedAddress && !showAddForm && (
                  <p className="text-[11px] text-amber-500/80 text-center mt-3 flex items-center justify-center gap-1">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                      <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
                    </svg>
                    Please select a shipping address
                  </p>
                )}

                {!selectedAddress && showAddForm && addresses.length === 0 && (
                  <p className="text-[11px] text-indigo-400/70 text-center mt-3">
                    Add an address above to continue
                  </p>
                )}

                <div className="flex items-center justify-center gap-1.5 mt-4 text-[10px] text-gray-600">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                  Secured by 256-bit SSL encryption
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}