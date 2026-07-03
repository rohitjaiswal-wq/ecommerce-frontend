"use client"

import { useEffect, useRef, useState } from "react"
import { FiMoreVertical } from "react-icons/fi"

export default function CategoryActions({ onEdit, onDelete }) {
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
        className="p-1.5 bg-black/50 backdrop-blur-sm hover:bg-black/80 border border-white/10 hover:border-white/20 rounded-lg transition-all"
      >
        <FiMoreVertical className="text-white text-sm" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-[#1a1a1a] border border-gray-700/60 rounded-xl overflow-hidden z-50 shadow-2xl shadow-black/50">
          <button
            onClick={(e) => { 
             e.stopPropagation(); 
              onEdit(); setOpen(false) }}
            className="w-full flex items-center gap-3 text-left px-4 py-2.5 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
            Edit
          </button>
          <div className="h-px bg-gray-800 mx-3" />
          <button
            onClick={(e) => { 
               e.stopPropagation();
              onDelete(); setOpen(false) }}
            className="w-full flex items-center gap-3 text-left px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
            Delete
          </button>
        </div>
      )}
    </div>
  )
}

