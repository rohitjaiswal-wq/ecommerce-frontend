"use client"

import {
  useEffect,
  useRef,
  useState
} from "react"

import { FiMoreVertical } from "react-icons/fi"

export default function ProductActions({
  onEdit,
  onDelete
}) {
  const [open, setOpen] =
    useState(false)

  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (
      event
    ) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(
          event.target
        )
      ) {
        setOpen(false)
      }
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside
    )

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      )
    }
  }, [])

  return (
    <div
      className="relative"
      ref={dropdownRef}
    >
      <button
        onClick={() =>
          setOpen(!open)
        }
        className="p-2 rounded hover:bg-gray-800"
      >
        <FiMoreVertical />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-36 bg-[#1a1a1a] border border-gray-700 rounded-xl shadow-xl z-50 overflow-hidden">
          <button
            onClick={() => {
              onEdit()

              setOpen(false)
            }}
            className="w-full text-left px-4 py-3 hover:bg-gray-800 transition"
          >
            Edit
          </button>

          <button
            onClick={() => {
              onDelete()

              setOpen(false)
            }}
            className="w-full text-left px-4 py-3 hover:bg-gray-800 text-red-400 transition"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  )
}