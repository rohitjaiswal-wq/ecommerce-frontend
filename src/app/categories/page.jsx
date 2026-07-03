"use client"

import {
  useEffect,
  useState
} from "react"

import Link from "next/link"

import {
  getCategories
} from "@/services/store.service"

export default function CategoriesPage() {

  const [categories,
    setCategories] =
    useState([])

  const fetchCategories =
    async () => {

      try {

        const response =
          await getCategories()

        setCategories(
          response.categories || []
        )

      } catch (error) {

        console.log(error)
      }
    }

  useEffect(() => {

    fetchCategories()

  }, [])

  return (

    <div className="max-w-7xl mx-auto px-6 py-10">

      <h1 className="text-4xl font-bold mb-10">

        Categories

      </h1>

      <div className="grid grid-cols-4 gap-6">

        {
          categories.map(
            (category) => (

              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
              >

                <div className="border rounded-lg p-4 cursor-pointer hover:shadow-lg transition">

                  {
                    category.image ? (

                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-48 object-cover rounded"
                      />

                    ) : (

                      <div className="w-full h-48 bg-gray-200 rounded flex items-center justify-center text-black">

                        No Image

                      </div>
                    )
                  }

                  <h2 className="mt-4 font-semibold">

                    {category.name}

                  </h2>

                  <p className="mt-2 text-sm text-gray-400">

                    {
                      category.products?.length || 0
                    }
                    {" "}
                    Products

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