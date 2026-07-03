"use client"

import {
  useEffect,
  useState
} from "react"

import {
  useParams
} from "next/navigation"

import Link from "next/link"

import {
  getCategoryBySlug
} from "@/services/category-store.service"

export default function CategoryPage() {

  const params =
    useParams()

  const [category,
    setCategory] =
    useState(null)

  const fetchCategory =
    async () => {

      try {

        const response =
          await getCategoryBySlug(
            params.slug
          )

        setCategory(
          response.category
        )

      } catch (error) {

        console.log(error)
      }
    }

  useEffect(() => {

    if (params.slug) {

      fetchCategory()
    }

  }, [params.slug])

  if (!category) {

    return (

      <div className="max-w-7xl mx-auto p-10">

        Loading...

      </div>
    )
  }

  return (

    <div className="max-w-7xl mx-auto px-6 py-10">

      <h1 className="text-4xl font-bold mb-10">

        {category.name}

      </h1>

      <div className="grid grid-cols-4 gap-6">

        {
          category.products.map(
            (product) => (

              <Link
               key={`${product.productId}-${product.categoryId}`}
               href={`/products/${product.product.slug}`}
              >

                <div className="border rounded-lg p-4 cursor-pointer hover:shadow-lg">

                  {
                    product.product.thumbnail ? (

                      <img
                        src={product.product.thumbnail}
                        alt={product.product.title}
                        className="w-full h-48 object-cover rounded"
                      />

                    ) : (

                      <div className="w-full h-48 bg-gray-200 rounded flex items-center justify-center text-black">

                        No Image

                      </div>
                    )
                  }

                  <h3 className="mt-4 font-semibold">

                    {product.product.title}

                  </h3>

                  <p className="mt-2">

                    ₹{product.product.price}

                  </p>

                </div>

              </Link>
            )
          )
        }

      </div>

    </div>
  )
}