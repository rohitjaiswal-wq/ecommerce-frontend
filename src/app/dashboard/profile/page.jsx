"use client"

import { useEffect, useState } from "react"
import { getProfile, updateProfile } from "@/services/user.service"

export default function ProfilePage() {
  const [user, setUser] = useState(null)
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)

  const fetchProfile = async () => {
    try {
      const response = await getProfile()
      setUser(response.user)
      setName(response.user.name)
    } catch (error) {
      console.log(error)
    }
  }

  const handleUpdate = async () => {
    try {
      setLoading(true)
      const response = await updateProfile(name)
      setUser(response.user)
      alert("Profile updated successfully")
    } catch (error) {
      console.log(error)
      alert("Failed to update profile")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchProfile() }, [])

  if (!user) {
    return (
      <div className="bg-[#0a0a0a] min-h-screen py-12">
        <div className="max-w-2xl mx-auto px-6 space-y-4 animate-pulse">
          <div className="h-6 bg-[#111] rounded-full w-32" />
          <div className="h-24 bg-[#111] rounded-2xl" />
          <div className="h-24 bg-[#111] rounded-2xl" />
          <div className="h-24 bg-[#111] rounded-2xl" />
        </div>
      </div>
    )
  }

  const initials = user.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U"

  return (
    <div className="bg-[#0a0a0a] min-h-screen py-12">
      <div className="max-w-2xl mx-auto px-6">

        {/* Page header */}
        <div className="mb-8">
          <p className="text-xs text-gray-500 uppercase tracking-[3px] font-medium mb-2">Account</p>
          <h1 className="text-2xl font-bold text-white">Profile</h1>
        </div>

        {/* Avatar + name banner */}
        <div className="flex items-center gap-5 bg-[#111] border border-gray-800/60 rounded-2xl p-5 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-lg font-bold shrink-0">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-base font-semibold text-white truncate">{user.name}</p>
            <p className="text-xs text-gray-500 mt-0.5">{user.email}</p>
          </div>
          <span className="text-[10px] font-semibold text-gray-500 bg-[#0d0d0d] border border-gray-800 px-2.5 py-1 rounded-full uppercase tracking-wide shrink-0">
            {user.role}
          </span>
        </div>

        {/* Form card */}
        <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden mb-5">

          {/* Editable: Name */}
          <div className="p-5 border-b border-gray-800/60">
            <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-widest mb-2">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-black/40 border border-gray-700 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10 rounded-xl px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-gray-600"
            />
          </div>

          {/* Read-only: Email */}
          <div className="p-5 border-b border-gray-800/60">
            <div className="flex items-center justify-between mb-2">
              <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest">
                Email Address
              </label>
              <span className="text-[10px] text-gray-600 bg-[#0d0d0d] border border-gray-800 px-2 py-0.5 rounded-full">Read only</span>
            </div>
            <div className="flex items-center gap-3 bg-black/20 border border-gray-800 rounded-xl px-4 py-3">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-600 shrink-0">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              <input
                type="text"
                value={user.email}
                readOnly
                className="flex-1 bg-transparent text-sm text-gray-400 outline-none cursor-not-allowed"
              />
            </div>
          </div>

          {/* Read-only: Role */}
          <div className="p-5 border-b border-gray-800/60">
            <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-widest mb-3">Role</label>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-indigo-400 rounded-full" />
              <span className="text-sm font-semibold text-white">{user.role}</span>
            </div>
          </div>

          {/* Read-only: Joined */}
          <div className="p-5">
            <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-widest mb-3">Member Since</label>
            <div className="flex items-center gap-2 text-sm text-white">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-600">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <span className="font-semibold">{new Date(user.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
            </div>
          </div>

        </div>

        {/* Save button */}
        <button
          onClick={handleUpdate}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-white text-black py-3.5 rounded-2xl text-sm font-semibold hover:bg-gray-100 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-white/10 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none cursor-pointer"
        >
          {loading ? (
            <>
              <svg className="animate-spin" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
              Saving...
            </>
          ) : (
            <>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
                <polyline points="17 21 17 13 7 13 7 21"/>
                <polyline points="7 3 7 8 15 8"/>
              </svg>
              Save Changes
            </>
          )}
        </button>

      </div>
    </div>
  )
}

