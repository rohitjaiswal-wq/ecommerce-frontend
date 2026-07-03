"use client"

import { useEffect, useState } from "react"
import { getAddresses, deleteAddress, createAddress, updateAddress } from "@/services/address.service"

const emptyForm = {
  fullName: "", phone: "", addressLine1: "", addressLine2: "",
  city: "", state: "", country: "", postalCode: "", isDefault: false,
}

const inputClass = "w-full bg-black/40 border border-gray-700 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition-all"

export default function AddressesPage() {
  const [addresses, setAddresses] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingAddress, setEditingAddress] = useState(null)
  const [formData, setFormData] = useState(emptyForm)

  const fetchAddresses = async () => {
    try {
      const response = await getAddresses()
      setAddresses(response.addresses)
    } catch (error) { console.log(error) }
  }

  useEffect(() => { fetchAddresses() }, [])

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this address?")
    if (!confirmed) return
    try {
      await deleteAddress(id)
      fetchAddresses()
    } catch (error) { console.log(error) }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }))
  }

  const handleSave = async () => {
    try {
      if (editingAddress) {
        await updateAddress(editingAddress.id, formData)
      } else {
        await createAddress(formData)
      }
      await fetchAddresses()
      setIsModalOpen(false)
      setEditingAddress(null)
      setFormData(emptyForm)
    } catch (error) { console.log(error) }
  }

  const openEdit = (address) => {
    setEditingAddress(address)
    setFormData({
      fullName: address.fullName, phone: address.phone,
      addressLine1: address.addressLine1, addressLine2: address.addressLine2 || "",
      city: address.city, state: address.state, country: address.country,
      postalCode: address.postalCode, isDefault: address.isDefault,
    })
    setIsModalOpen(true)
  }

  return (
    <div className="bg-[#0a0a0a] min-h-screen py-12">
      <div className="max-w-2xl mx-auto px-6">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-[3px] font-medium mb-2">Account</p>
            <h1 className="text-2xl font-bold text-white">Addresses</h1>
          </div>
          <button
            onClick={() => { setEditingAddress(null); setFormData(emptyForm); setIsModalOpen(true) }}
            className="flex items-center gap-2 bg-white text-black px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Add Address
          </button>
        </div>

        {/* Empty state */}
        {addresses.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center bg-[#111] border border-dashed border-gray-800 rounded-2xl">
            <div className="w-14 h-14 bg-[#0d0d0d] border border-gray-800 rounded-2xl flex items-center justify-center mb-4">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-gray-600">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                <circle cx="12" cy="9" r="2.5"/>
              </svg>
            </div>
            <p className="text-sm font-semibold text-gray-400 mb-1">No addresses saved</p>
            <p className="text-xs text-gray-600">Add a delivery address to get started</p>
          </div>
        )}

        {/* Address cards */}
        <div className="space-y-4">
          {addresses.map((address) => (
            <div
              key={address.id}
              className={`relative bg-[#111] border rounded-2xl p-5 transition-all ${
                address.isDefault ? "border-indigo-500/30" : "border-gray-800/60 hover:border-gray-700"
              }`}
            >
              {/* Default badge */}
              {address.isDefault && (
                <span className="absolute top-4 right-4 text-[10px] font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-full">
                  Default
                </span>
              )}

              {/* Name */}
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-[#0d0d0d] border border-gray-800 rounded-lg flex items-center justify-center shrink-0">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-gray-500">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                </div>
                <h3 className="text-sm font-semibold text-white">{address.fullName}</h3>
              </div>

              {/* Address details */}
              <div className="pl-10 space-y-1 mb-4">
                {address.addressLine1 && <p className="text-xs text-gray-400">{address.addressLine1}</p>}
                {address.addressLine2 && <p className="text-xs text-gray-400">{address.addressLine2}</p>}
                <p className="text-xs text-gray-400">
                  {[address.city, address.state].filter(Boolean).join(", ")}
                </p>
                {address.country && <p className="text-xs text-gray-400">{address.country} — {address.postalCode}</p>}
                {address.phone && (
                  <div className="flex items-center gap-1.5 pt-1">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-gray-600">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                    <span className="text-xs text-gray-500">{address.phone}</span>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 pl-10 border-t border-gray-800/60 pt-4">
                <button
                  onClick={() => openEdit(address)}
                  className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 border border-gray-700 hover:border-gray-600 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
                >
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                  </svg>
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(address.id)}
                  className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-red-400 hover:bg-red-500/5 border border-transparent hover:border-red-500/20 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
                >
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                    <path d="M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                  </svg>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Modal ─────────────────────────────────────────────────────── */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#111] border border-gray-800 rounded-2xl w-full max-w-xl shadow-2xl max-h-[90vh] overflow-y-auto">

            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-800">
              <div>
                <h2 className="text-base font-semibold text-white">
                  {editingAddress ? "Edit Address" : "Add New Address"}
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">Fill in your delivery details</p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white cursor-pointer"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Form */}
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Full Name</label>
                  <input name="fullName" placeholder="John Doe" value={formData.fullName} onChange={handleChange} className={inputClass} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Phone</label>
                  <input name="phone" placeholder="+91 98765 43210" value={formData.phone} onChange={handleChange} className={inputClass} />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Address Line 1</label>
                <input name="addressLine1" placeholder="Street, Building, House No." value={formData.addressLine1} onChange={handleChange} className={inputClass} />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Address Line 2 <span className="normal-case font-normal text-gray-700">(optional)</span></label>
                <input name="addressLine2" placeholder="Apartment, Suite, Floor" value={formData.addressLine2} onChange={handleChange} className={inputClass} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">City</label>
                  <input name="city" placeholder="Mumbai" value={formData.city} onChange={handleChange} className={inputClass} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">State</label>
                  <input name="state" placeholder="Maharashtra" value={formData.state} onChange={handleChange} className={inputClass} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Country</label>
                  <input name="country" placeholder="India" value={formData.country} onChange={handleChange} className={inputClass} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Postal Code</label>
                  <input name="postalCode" placeholder="400001" value={formData.postalCode} onChange={handleChange} className={inputClass} />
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
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  )}
                </div>
                <input type="checkbox" name="isDefault" checked={formData.isDefault} onChange={handleChange} className="sr-only" />
                <div>
                  <p className="text-sm font-medium text-white">Set as default address</p>
                  <p className="text-xs text-gray-500">Used automatically at checkout</p>
                </div>
              </label>
            </div>

            {/* Footer */}
            <div className="flex gap-3 px-6 py-5 border-t border-gray-800">
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 border border-gray-700 hover:border-gray-600 text-gray-400 hover:text-white py-3 rounded-xl text-sm font-medium transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 bg-white text-black py-3 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-all hover:-translate-y-0.5 hover:shadow-lg cursor-pointer"
              >
                {editingAddress ? "Save Changes" : "Add Address"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

