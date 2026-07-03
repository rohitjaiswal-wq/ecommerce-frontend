"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { loginSchema } from "@/validations/auth.validation"
import { loginUser } from "@/services/auth.service"
import Cookies from "js-cookie"
import toast from "react-hot-toast"
import { useDispatch } from "react-redux"
import { fetchCart } from "@/redux/slices/cartSlice"
const toastStyle = {
  background: "#1a1a2e",
  color: "#fff",
  borderRadius: "12px",
  fontSize: "14px",
}

export default function LoginForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(loginSchema) })

  const onSubmit = async (data) => {
    setIsLoading(true)
    try {
      const response = await loginUser(data)
      Cookies.set("token", response.token)
      Cookies.set("role", response.user.role)
      localStorage.setItem("user", JSON.stringify(response.user))
      setTimeout(async () => {

  try {

    dispatch(fetchCart())

  } catch (error) {

    console.log(error)
  }

}, 100)
      toast.success("Welcome back! Redirecting...", {
        style: { ...toastStyle, border: "1px solid rgba(99,102,241,0.4)" },
        iconTheme: { primary: "#818cf8", secondary: "#0a0a0a" },
      })

      setTimeout(() => {
        router.push(response.user.role === "ADMIN" ? "/admin" : "/dashboard")
      }, 800)
    } catch (error) {
      const message = error?.response?.data?.message || "Invalid email or password"
      toast.error(message, {
        style: { ...toastStyle, border: "1px solid rgba(239,68,68,0.4)" },
        iconTheme: { primary: "#f87171", secondary: "#0a0a0a" },
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Email */}
      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-white/50 uppercase tracking-wider">
          Email address
        </label>
        <div className={`flex items-center gap-3 bg-white/[0.04] border rounded-xl px-4 transition-all
          ${errors.email ? "border-red-500/50" : "border-white/10 focus-within:border-indigo-500/50 focus-within:bg-indigo-500/5 focus-within:ring-2 focus-within:ring-indigo-500/10"}`}>
          <svg className="text-white/25 shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
          <input
            type="email"
            placeholder="you@example.com"
            {...register("email")}
            className="flex-1 bg-transparent border-none outline-none py-3.5 text-[15px] text-white placeholder:text-white/20"
          />
        </div>
        {errors.email && <p className="text-xs text-red-400 pl-1">{errors.email.message}</p>}
      </div>

      {/* Password */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-center">
          <label className="block text-xs font-medium text-white/50 uppercase tracking-wider">
            Password
          </label>
          <a href="#" className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
            Forgot password?
          </a>
        </div>
        <div className={`flex items-center gap-3 bg-white/[0.04] border rounded-xl px-4 transition-all
          ${errors.password ? "border-red-500/50" : "border-white/10 focus-within:border-indigo-500/50 focus-within:bg-indigo-500/5 focus-within:ring-2 focus-within:ring-indigo-500/10"}`}>
          <svg className="text-white/25 shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <input
            type="password"
            placeholder="Enter your password"
            {...register("password")}
            className="flex-1 bg-transparent border-none outline-none py-3.5 text-[15px] text-white placeholder:text-white/20"
          />
        </div>
        {errors.password && <p className="text-xs text-red-400 pl-1">{errors.password.message}</p>}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-2 py-4 px-6 mt-2
          bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold text-[15px]
          rounded-xl transition-all duration-200
          hover:shadow-[0_8px_25px_rgba(99,102,241,0.4)] hover:-translate-y-0.5
          active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none cursor-pointer"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
            Signing in...
          </>
        ) : (
          <>
            Sign in
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </>
        )}
      </button>
    </form>
  )
}



