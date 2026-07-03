import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-gray-800/60 text-white mt-20">

      {/* Top CTA strip */}
      <div className="border-b border-gray-800/60">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white">Get exclusive deals in your inbox</h3>
            <p className="text-sm text-gray-500 mt-1">No spam. Unsubscribe anytime.</p>
          </div>
          <div className="flex items-center gap-0 w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 md:w-72 bg-[#111] border border-gray-700 border-r-0 rounded-l-xl px-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none focus:border-indigo-500/50 transition-colors"
            />
            <button className="bg-white text-black px-5 py-3 rounded-r-xl text-sm font-semibold hover:bg-gray-100 transition-colors shrink-0 cursor-pointer">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">

          {/* Brand col */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shrink-0">
                <svg width="16" height="16" viewBox="0 0 32 32" fill="none">
                  <rect width="13" height="13" rx="2.5" fill="black"/>
                  <rect x="17" width="13" height="13" rx="2.5" fill="black" fillOpacity="0.5"/>
                  <rect y="17" width="13" height="13" rx="2.5" fill="black" fillOpacity="0.5"/>
                  <rect x="17" y="17" width="13" height="13" rx="2.5" fill="black"/>
                </svg>
              </div>
              <span className="text-lg font-bold tracking-wide">LUXE</span>
            </div>

            <p className="text-sm text-gray-400 leading-relaxed mb-6 max-w-xs">
              Curated collections from the world's finest brands. Quality products delivered to your door.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {[
                { label: "Instagram", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" },
                { label: "Twitter/X", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.736-8.857L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
                { label: "Facebook", path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="w-9 h-9 flex items-center justify-center bg-[#111] border border-gray-800 hover:border-gray-600 rounded-lg text-gray-500 hover:text-white transition-all hover:-translate-y-0.5"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold text-white uppercase tracking-[2px] mb-5">Shop</h3>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "All Products", href: "/products" },
                { label: "My Account", href: "/dashboard" },
                { label: "Categories", href: "/categories" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-500 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-white uppercase tracking-[2px] mb-5">Support</h3>
            <ul className="space-y-3">
              {["Contact Us", "Shipping Policy", "Return Policy", "Privacy Policy", "Terms of Service"].map((item) => (
                <li key={item}>
                  <span className="text-sm text-gray-500 hover:text-white transition-colors cursor-pointer">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-white uppercase tracking-[2px] mb-5">Contact</h3>
            <div className="space-y-4">
              {[
                {
                  icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
                  text: "support@ecommerce.com"
                },
                {
                  icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
                  text: "+91 9876543210"
                },
                {
                  icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z",
                  text: "Mumbai, India"
                },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-[#111] border border-gray-800 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-400">
                      <path d={item.icon} />
                    </svg>
                  </div>
                  <span className="text-sm text-gray-400">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Trust badges */}
            <div className="flex items-center gap-2 mt-6 flex-wrap">
              {["Secure Pay", "Easy Return", "Fast Ship"].map((badge) => (
                <span key={badge} className="text-[10px] font-medium text-gray-500 bg-[#111] border border-gray-800 px-2.5 py-1 rounded-full">
                  ✓ {badge}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800/60">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-600">© 2026 LUXE. All rights reserved.</p>
          <div className="flex items-center gap-1.5">
            {["visa", "mastercard", "upi", "cod"].map((method) => (
              <span key={method} className="text-[10px] font-semibold text-gray-600 bg-[#111] border border-gray-800 px-2 py-1 rounded-md uppercase tracking-wide">
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>

    </footer>
  )
}