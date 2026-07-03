import api from "@/lib/axios"

export const getCategoryBySlug =
  async (slug) => {

    const response =
      await api.get(
        `/categories/slug/${slug}`
      )

    return response.data
}

export const getCategories =
  async () => {

    const response =
      await api.get(
        "/categories"
      )

    return response.data
}