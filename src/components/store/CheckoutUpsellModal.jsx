"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { addToCart } from "@/services/cart.service"
import { useDispatch } from "react-redux"
import { fetchCart } from "@/redux/slices/cartSlice"
export default function CheckoutUpsellModal({

    isOpen,

    products,

    onClose

}) {

    const router = useRouter()
    const dispatch = useDispatch()

    const [selectedProducts, setSelectedProducts] = useState([])
    const toggleProduct = (product) => {

        setSelectedProducts((prev) => {

            const exists =

                prev.find(

                    (item) => item.id === product.id

                )

            if (exists) {

                return prev.filter(

                    (item) => item.id !== product.id

                )

            }

            return [...prev, product]

        })

    }
    const handleAddSelected = async () => {

  try {

    for (const product of selectedProducts) {

      const defaultVariant =

        product.variants?.find(
          (variant) => variant.isDefault
        ) ||

        product.variants?.[0]

      await addToCart({

        productId: product.id,

        variantId: defaultVariant?.id || null,

        quantity: 1

      })

    }

    await dispatch(fetchCart())

    onClose()

    router.push("/checkout")

  }

  catch (error) {

    console.log(error)

  }

}

    if (!isOpen) return null

    return (

        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[999] flex items-center justify-center p-4">

            <div className="bg-[#111] border border-gray-800 rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">

                {/* Header */}

                <div className="flex items-center justify-between px-6 py-5 border-b border-gray-800">

                    <div>

                        <h2 className="text-xl font-bold text-white">

                            Complete Your Purchase

                        </h2>

                        <p className="text-sm text-gray-500 mt-1">

                            Customers also bought these products.

                        </p>

                    </div>

                    <button

                        onClick={onClose}

                        className="text-gray-500 hover:text-white text-xl cursor-pointer"

                    >

                        ✕

                    </button>

                </div>

                {/* Products */}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 p-6 overflow-y-auto">

                    {products.map((product) => {

                        const defaultVariant =

                            product.variants?.find(

                                (variant) => variant.isDefault

                            ) ||

                            product.variants?.[0]

                        const price =

                            defaultVariant?.price ??

                            product.price

                        return (

                            <div

                                key={product.id}

                                className="bg-[#0d0d0d] border border-gray-800 rounded-xl overflow-hidden"

                            >

                                <img

                                    src={

                                        product.thumbnail ||

                                        "https://placehold.co/400x400"

                                    }

                                    alt={product.title}

                                    className="w-full h-52 object-cover"

                                />

                                <div className="p-4">

                                    <h3 className="text-white text-sm font-semibold line-clamp-2">

                                        {product.title}

                                    </h3>

                                    <p className="text-lg font-bold text-white mt-2">

                                        ₹{price.toLocaleString()}

                                    </p>

                                    <button

                                        onClick={() => toggleProduct(product)}

                                        className={`mt-4 w-full py-2 rounded-lg font-medium transition cursor-pointer
                                       ${selectedProducts.some(

                                            (item) => item.id === product.id

                                        )

                                                ?

                                                "bg-emerald-500 text-white"

                                                :

                                                "bg-white text-black hover:bg-gray-200"

                                            }

  `}

                                    >

                                        {

                                            selectedProducts.some(

                                                (item) => item.id === product.id

                                            )

                                                ?

                                                "Selected"

                                                :

                                                "Add"

                                        }

                                    </button>

                                </div>

                            </div>

                        )

                    })}

                </div>

                {/* Footer */}

                <div className="border-t border-gray-800 p-5 flex justify-end gap-4">

                    <button

                        onClick={() => {

                            onClose()

                            router.push("/checkout")

                        }}

                        className="border border-gray-700 text-white px-6 py-3 rounded-xl hover:bg-white/5 transition cursor-pointer"

                    >

                        Skip & Continue

                    </button>

                    <button

                        onClick={handleAddSelected}

                        className="bg-white text-black px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition cursor-pointer"

                    >

                        Add Selected & Continue

                    </button>

                </div>

            </div>

        </div>

    )

}