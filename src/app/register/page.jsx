import RegisterForm from "@/components/forms/RegisterForm"
import Link from "next/link"

const perks = [
  { icon: "🚚", title: "Free Shipping", desc: "On orders over ₹999" },
  { icon: "🔄", title: "Easy Returns", desc: "30-day hassle-free returns" },
  { icon: "🎁", title: "Member Rewards", desc: "Earn points on every order" },
]

export default function RegisterPage() {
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

        {/* Hero + perks */}
        <div className="relative z-10 space-y-8">
          <div className="space-y-4">
            <h2 className="text-white text-5xl font-bold font-serif leading-tight">
              Join millions of<br />happy shoppers.
            </h2>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm">
              Create your account and unlock exclusive member benefits, early access to sales, and personalised recommendations.
            </p>
          </div>

          <div className="space-y-3">
            {perks.map((p) => (
              <div key={p.title} className="flex items-center gap-4 bg-white/5 border border-white/[0.08] rounded-xl px-5 py-4 backdrop-blur-sm">
                <span className="text-2xl">{p.icon}</span>
                <div>
                  <p className="text-white text-sm font-semibold">{p.title}</p>
                  <p className="text-white/40 text-xs mt-0.5">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 bg-[#0a0a0a] flex items-center justify-center p-8 lg:p-16">
        <div className="w-full max-w-md">
          <div className="mb-10">
            <h1 className="text-white text-4xl font-bold font-serif mb-2">Create account</h1>
            <p className="text-white/40 text-sm">Start your shopping journey today</p>
          </div>

          <RegisterForm />

          <p className="mt-7 text-center text-sm text-white/35">
            Already have an account?{" "}
            <Link href="/login" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

