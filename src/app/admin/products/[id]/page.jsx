"use client"

import {
  useEffect,
  useState
} from "react"
import {
  useParams
} from "next/navigation"
import {
  getProductById
} from "@/services/product.service"

export default function ProductDetailsPage() {
  const params = useParams()
  const [product, setProduct] =
    useState(null)

  const fetchProduct = async () => {
    try {
      const response =
        await getProductById(
          params.id
        )

      setProduct(response.product)
      console.log(response.product.category)
    } catch (error) {
      console.log(error)
    }
  }

useEffect(() => {

  if (params?.id) {
    fetchProduct()
  }

}, [params?.id])

  if (!product) {
    return (
      <div className="text-white p-10">
        Loading...
      </div>
    )
  }

  return (
  <div className="bg-black min-h-screen text-white p-8">

    {/* Header */}

    <div className="bg-zinc-900 rounded-xl p-6 mb-6">

      <div className="flex items-center gap-4">

        <img
          src={
            product.thumbnail ||
            "https://placehold.co/150x150"
          }
          alt={product.title}
          className="w-20 h-20 rounded-lg object-cover"
        />

        <div>

          <h1 className="text-3xl font-bold">
            {product.title}
          </h1>

          <p className="text-gray-400">
            {product.slug}
          </p>

        </div>

      </div>

    </div>

    <div className="grid grid-cols-3 gap-6">

      {/* Left Side */}

      <div className="col-span-2 space-y-6">

        {/* Basic Information */}

       <div className="bg-zinc-900 rounded-xl p-6">

  <h2 className="text-xl font-semibold mb-4">
    Product Details
  </h2>

  <div className="space-y-3">

    <p>
      <strong>Status:</strong>{" "}
      {product.status}
    </p>

    <p>
      <strong>Category:</strong>{" "}
      {product.category
        ? product.category.name
        : "No Category"}
    </p>

    <p>
      <strong>SKU:</strong>{" "}
      {product.sku}
    </p>

  </div>

</div>
{/* Attributes */}

<div className="bg-zinc-900 rounded-xl p-6">

  <h2 className="text-xl font-semibold mb-4">
    Attributes
  </h2>

  <div className="grid grid-cols-2 gap-4">

    <div className="bg-zinc-800 p-4 rounded-lg">
      <p className="text-gray-400 text-sm">
        Weight
      </p>

      <p className="font-medium">
        {product.weight || "-"}
      </p>
    </div>

    <div className="bg-zinc-800 p-4 rounded-lg">
      <p className="text-gray-400 text-sm">
        Length
      </p>

      <p className="font-medium">
        {product.length || "-"}
      </p>
    </div>

    <div className="bg-zinc-800 p-4 rounded-lg">
      <p className="text-gray-400 text-sm">
        Width
      </p>

      <p className="font-medium">
        {product.width || "-"}
      </p>
    </div>

    <div className="bg-zinc-800 p-4 rounded-lg">
      <p className="text-gray-400 text-sm">
        Height
      </p>

      <p className="font-medium">
        {product.height || "-"}
      </p>
    </div>

  </div>

</div>
{/* SEO */}

<div className="bg-zinc-900 rounded-xl p-6">

  <h2 className="text-xl font-semibold mb-4">
    SEO
  </h2>

  <div className="space-y-4">

    <div>
      <p className="text-gray-400 text-sm">
        Meta Title
      </p>

      <p>
        {product.metaTitle || "-"}
      </p>
    </div>

    <div>
      <p className="text-gray-400 text-sm">
        Meta Description
      </p>

      <p>
        {product.metaDescription || "-"}
      </p>
    </div>

  </div>

</div>

        {/* Images */}

        <div className="bg-zinc-900 rounded-xl p-6">

          <h2 className="text-xl font-semibold mb-4">
            Media
          </h2>

          <div className="grid grid-cols-4 gap-4">

            {product.images?.map(
              (image) => (
                <img
                  key={image.id}
                  src={image.url}
                  alt=""
                  className="w-full h-32 object-cover rounded-lg"
                />
              )
            )}

          </div>

        </div>

        {/* Product Options */}

        {product.options?.length >
          0 && (
          <div className="bg-zinc-900 rounded-xl p-6">

            <h2 className="text-xl font-semibold mb-4">
              Options
            </h2>

            {product.options.map(
              (option) => (
                <div
                  key={option.id}
                  className="mb-4"
                >

                  <h3 className="font-medium mb-2">
                    {option.name}
                  </h3>

                  <div className="flex gap-2 flex-wrap">

                    {option.values?.map(
                      (value) => (
                        <span
                          key={
                            value.id
                          }
                          className="px-3 py-1 bg-zinc-800 rounded-full text-sm"
                        >
                          {
                            value.value
                          }
                        </span>
                      )
                    )}

                  </div>

                </div>
              )
            )}

          </div>
        )}

        {/* Variants */}

        {product.variants?.length >
          0 && (
          <div className="bg-zinc-900 rounded-xl p-6">

            <h2 className="text-xl font-semibold mb-4">
              Variants
            </h2>

            <table className="w-full">

              <thead>

                <tr className="border-b border-zinc-700">

                  <th className="text-left py-3">
                    SKU
                  </th>

                  <th className="text-left py-3">
                    Price
                  </th>

                  <th className="text-left py-3">
                    Stock
                  </th>

                </tr>

              </thead>

              <tbody>

                {product.variants.map(
                  (variant) => (
                    <tr
                      key={
                        variant.id
                      }
                      className="border-b border-zinc-800"
                    >

                      <td className="py-3">
                        {variant.sku}
                      </td>

                      <td className="py-3">
                        ₹
                        {
                          variant.price
                        }
                      </td>

                      <td className="py-3">
                        {
                          variant.availableStock
                        }
                      </td>

                    </tr>
                  )
                )}

              </tbody>

            </table>

          </div>
        )}

      </div>

      {/* Right Side */}

      <div className="space-y-6">

        <div className="bg-zinc-900 rounded-xl p-6">

          <h2 className="text-xl font-semibold mb-4">
            Status
          </h2>

          <p>
            {product.status}
          </p>

        </div>

        <div className="bg-zinc-900 rounded-xl p-6">

          <h2 className="text-xl font-semibold mb-4">
            Inventory
          </h2>

          <p>
            Stock:{" "}
            {product.availableStock}
          </p>

          <p>
            Price: ₹
            {product.price}
          </p>

        </div>

      </div>

    </div>

  </div>
)
}