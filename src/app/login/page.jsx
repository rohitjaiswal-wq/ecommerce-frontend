import LoginForm from "@/components/forms/LoginForm"
import Link from "next/link"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex w-[45%] bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] p-12 flex-col justify-between relative overflow-hidden">
        {/* Glow blobs */}
        <div className="absolute top-[-100px] right-[-200px] w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] rounded-full bg-pink-500/10 blur-3xl pointer-events-none" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect width="14" height="14" rx="3" fill="white" />
            <rect x="18" width="14" height="14" rx="3" fill="white" fillOpacity="0.5" />
            <rect y="18" width="14" height="14" rx="3" fill="white" fillOpacity="0.5" />
            <rect x="18" y="18" width="14" height="14" rx="3" fill="white" />
          </svg>
          <span className="text-white text-2xl font-bold tracking-[4px] font-serif">LUXE</span>
        </div>

        {/* Hero text */}
        <div className="relative z-10 space-y-6">
          <h2 className="text-white text-5xl font-bold font-serif leading-tight">
            Discover your<br />perfect style.
          </h2>
          <p className="text-white/50 text-base leading-relaxed max-w-xs">
            Curated collections from the world's finest brands, delivered to your door.
          </p>

          {/* Stats */}
          <div className="flex items-center gap-8 pt-4">
            {[
              { num: "50K+", label: "Products" },
              { num: "200+", label: "Brands" },
              { num: "1M+", label: "Customers" },
            ].map((s, i, arr) => (
              <div key={s.label} className="flex items-center gap-8">
                <div className="flex flex-col gap-1">
                  <span className="text-white text-2xl font-semibold">{s.num}</span>
                  <span className="text-white/40 text-xs uppercase tracking-widest">{s.label}</span>
                </div>
                {i < arr.length - 1 && <div className="w-px h-10 bg-white/10" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 bg-[#0a0a0a] flex items-center justify-center p-8 lg:p-16">
        <div className="w-full max-w-md">
          <div className="mb-10">
            <h1 className="text-white text-4xl font-bold font-serif mb-2">Welcome back</h1>
            <p className="text-white/40 text-sm">Sign in to your account to continue shopping</p>
          </div>

          <LoginForm />

          <p className="mt-7 text-center text-sm text-white/35">
            Don't have an account?{" "}
            <Link href="/register" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
