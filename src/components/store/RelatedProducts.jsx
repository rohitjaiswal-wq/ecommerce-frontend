"use client"

import Link from "next/link"

export default function RelatedProducts({
    products
}) {

    if (!products?.length) {

        return null

    }

    return (

        <section className="mt-20 border-t border-gray-800/60 pt-14">

            <div className="flex items-center justify-between mb-8">

                <div>

                    <p className="text-xs uppercase tracking-[3px] text-gray-500 font-medium mb-2">

                        You May Also Like

                    </p>

                    <h2 className="text-3xl font-bold text-white">

                        Related Products

                    </h2>

                </div>

                <Link
                    href="/products"
                    className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                    View All →
                </Link>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                {products.map((product) => (

                    <Link
                        key={product.id}
                        href={`/products/${product.slug}`}
                        className="group"
                    >

                        <div className="bg-[#111] border border-gray-800 rounded-2xl overflow-hidden hover:border-indigo-500/40 transition-all duration-300 hover:-translate-y-1">

                            {/* Product Image */}

                            <div className="relative aspect-square overflow-hidden bg-black">

                                <img
                                    src={
                                        product.thumbnail ||
                                        "https://placehold.co/600x600/111/333?text=No+Image"
                                    }
                                    alt={product.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />

                                {product.comparePrice > product.price && (

                                    <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-semibold px-2 py-1 rounded-full">

                                        Sale

                                    </span>

                                )}

                            </div>

                            {/* Product Details */}

                            <div className="p-4">

                                <h3 className="text-white font-semibold line-clamp-2 group-hover:text-indigo-400 transition-colors">

                                    {product.title}

                                </h3>

                                <p className="text-xs text-gray-500 mt-2 line-clamp-2">

                                    {product.shortDescription || "No description available"}

                                </p>

                                <div className="flex items-center gap-2 mt-4">

                                    <span className="text-xl font-bold text-white">

                                        ₹{
                                            (
                                                product.variants?.find(
                                                    (variant) => variant.isDefault
                                                )?.price ??

                                                product.variants?.[0]?.price ??

                                                product.price
                                            ).toLocaleString("en-IN")
                                        }

                                    </span>

                                    {product.comparePrice > product.price && (

                                        <span className="text-sm text-gray-500 line-through">

                                            ₹{product.comparePrice}

                                        </span>

                                    )}

                                </div>

                                <button
                                    className="w-full mt-5 bg-white text-black py-2.5 rounded-xl font-medium hover:bg-gray-100 transition cursor-pointer"
                                >
                                    View Product
                                </button>

                            </div>

                        </div>

                    </Link>

                ))}

            </div>

        </section>

    )

}