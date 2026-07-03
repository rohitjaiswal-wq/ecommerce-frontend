"use client"

import { useEffect, useState, useRef } from "react"
import { getFeaturedProducts, getLatestProducts, getCategories } from "@/services/store.service"
import Link from "next/link"

// ─── Scroll-reveal hook ───────────────────────────────────────────────────────
function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return [ref, visible]
}

// ─── Product Card ─────────────────────────────────────────────────────────────
function ProductCard({ product, index }) {
  const [ref, visible] = useReveal()
  return (
    <Link href={`/products/${product.slug}`} ref={ref}
      className="group block"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.6s ease ${index * 0.08}s, transform 0.6s ease ${index * 0.08}s`
      }}
    >
      <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden hover:border-gray-600 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40">
        <div className="relative overflow-hidden aspect-[4/3] bg-[#0a0a0a]">
          <img
            src={product.thumbnail || "https://placehold.co/400x300/111/222?text=Product"}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
            <span className="bg-white text-black text-xs font-semibold px-3 py-1.5 rounded-full">
              View
            </span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="text-sm font-medium text-white truncate mb-1">{product.title}</h3>
          <p className="text-base font-bold text-white">₹{product.displayPrice}</p>
        </div>
      </div>
    </Link>
  )
}

// ─── Category Card ────────────────────────────────────────────────────────────
function CategoryCard({ category, index }) {
  const [ref, visible] = useReveal()
  return (
    <Link href={`/categories/${category.slug}`} ref={ref}
      className="group block"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`
      }}
    >
      <div className="relative overflow-hidden rounded-2xl aspect-square bg-[#111] border border-gray-800/60 hover:border-gray-600 transition-all duration-300 hover:-translate-y-1">
        <img
          src={category.image || "https://placehold.co/400x400/111/222?text=Category"}
          alt={category.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-semibold text-sm">{category.name}</h3>
          <p className="text-gray-400 text-xs mt-0.5 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Shop now
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </p>
        </div>
      </div>
    </Link>
  )
}

// ─── Section Header ───────────────────────────────────────────────────────────
function SectionHeader({ label, title, href, linkText }) {
  const [ref, visible] = useReveal()
  return (
    <div ref={ref} className="flex items-end justify-between mb-8"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: "opacity 0.5s ease, transform 0.5s ease"
      }}
    >
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-[3px] font-medium mb-2">{label}</p>
        <h2 className="text-2xl font-bold text-white">{title}</h2>
      </div>
      {href && (
        <Link href={href} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors group">
          {linkText}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:translate-x-0.5 transition-transform">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      )}
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [latestProducts, setLatestProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [heroVisible, setHeroVisible] = useState(false)

  const fetchData = async () => {
    try {
      const [featured, latest, categoryData] = await Promise.all([
        getFeaturedProducts(),
        getLatestProducts(),
        getCategories()
      ])
      setFeaturedProducts(featured.products || [])
      setLatestProducts(latest.products || [])
      setCategories(categoryData.categories || [])
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchData()
    const t = setTimeout(() => setHeroVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="bg-[#0a0a0a] min-h-screen">

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">

        {/* Background */}
        <div className="absolute inset-0 bg-[#0a0a0a]">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-indigo-600/10 blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-violet-600/8 blur-[120px]" />
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "60px 60px" }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-24 pb-16">
          <div className="max-w-3xl">

            {/* Badge */}
            <div style={{ opacity: heroVisible ? 1 : 0, transform: heroVisible ? "translateY(0)" : "translateY(20px)", transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s" }}>
              <span className="inline-flex items-center gap-2 text-xs font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-4 py-2 rounded-full mb-8">
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse" />
                New arrivals every week
              </span>
            </div>

            {/* Headline */}
            <div style={{ opacity: heroVisible ? 1 : 0, transform: heroVisible ? "translateY(0)" : "translateY(30px)", transition: "opacity 0.8s ease 0.25s, transform 0.8s ease 0.25s" }}>
              <h1 className="text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6">
                Discover
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
                  Amazing
                </span>
                Products
              </h1>
            </div>

            {/* Subtext */}
            <div style={{ opacity: heroVisible ? 1 : 0, transform: heroVisible ? "translateY(0)" : "translateY(20px)", transition: "opacity 0.7s ease 0.4s, transform 0.7s ease 0.4s" }}>
              <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-xl">
                Shop the latest products at the best prices. Curated collections from top brands delivered to your door.
              </p>
            </div>

            {/* CTAs */}
            <div style={{ opacity: heroVisible ? 1 : 0, transform: heroVisible ? "translateY(0)" : "translateY(20px)", transition: "opacity 0.7s ease 0.55s, transform 0.7s ease 0.55s" }}
              className="flex items-center gap-4 flex-wrap">
              <Link href="/products"
                className="flex items-center gap-2 bg-white text-black px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-gray-100 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-white/10">
                Shop Now
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link href="/categories"
                className="flex items-center gap-2 border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white px-7 py-3.5 rounded-xl font-medium text-sm transition-all">
                Browse Categories
              </Link>
            </div>

          </div>

          {/* Floating stats */}
          <div style={{ opacity: heroVisible ? 1 : 0, transition: "opacity 0.8s ease 0.7s" }}
            className="flex items-center gap-8 mt-20 pt-8 border-t border-gray-800/60 flex-wrap">
            {[
              { num: "10K+", label: "Products" },
              { num: "500+", label: "Brands" },
              { num: "50K+", label: "Happy Customers" },
              { num: "Free", label: "Shipping above ₹999" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-xl font-bold text-white">{s.num}</p>
                <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MARQUEE STRIP ────────────────────────────────────────────────── */}
      <div className="border-y border-gray-800/60 py-4 overflow-hidden bg-[#0d0d0d]">
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {["Free Shipping", "New Arrivals Daily", "Easy Returns", "Secure Checkout", "Top Brands", "Exclusive Deals", "Free Shipping", "New Arrivals Daily", "Easy Returns", "Secure Checkout", "Top Brands", "Exclusive Deals"].map((text, i) => (
            <span key={i} className="flex items-center gap-3 text-sm text-gray-500">
              <span className="w-1 h-1 bg-indigo-500 rounded-full shrink-0" />
              {text}
            </span>
          ))}
        </div>
      </div>

      {/* ── CATEGORIES ───────────────────────────────────────────────────── */}
      {categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-20">
          <SectionHeader label="Collections" title="Shop by Category" href="/categories" linkText="All categories" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((category, i) => (
              <CategoryCard key={category.id} category={category} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* ── FEATURED PRODUCTS ────────────────────────────────────────────── */}
      {featuredProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-20">

          {/* Banner accent */}
          <div className="relative mb-10 p-6 rounded-2xl bg-gradient-to-r from-indigo-500/10 via-violet-500/5 to-transparent border border-indigo-500/15 overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-indigo-500/5 to-transparent" />
            <SectionHeader label="Handpicked" title="Featured Products" href="/products?featured=true" linkText="View all" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* ── LATEST PRODUCTS ──────────────────────────────────────────────── */}
      {latestProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-20">
          <SectionHeader label="Just In" title="Latest Arrivals" href="/products?sort=latest" linkText="See all" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {latestProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* ── BOTTOM CTA BANNER ────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 p-12 text-center">
          <div className="absolute inset-0 opacity-20"
            style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)", backgroundSize: "40px 40px" }}
          />
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-3">Ready to start shopping?</h2>
            <p className="text-indigo-200 mb-8 max-w-md mx-auto">Join thousands of happy customers and discover your next favourite product.</p>
            <Link href="/products"
              className="inline-flex items-center gap-2 bg-white text-indigo-700 px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-indigo-50 transition-all hover:-translate-y-0.5 hover:shadow-xl">
              Explore All Products
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Marquee animation */}
      <style jsx global>{`
        @keyframes marquee {
          from { transform: translateX(0) }
          to { transform: translateX(-50%) }
        }
        .animate-marquee {
          animation: marquee 28s linear infinite;
        }
      `}</style>
    </div>
  )
}


