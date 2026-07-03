import api from "@/lib/axios"

export const getFeaturedProducts =
  async () => {

    const response =
      await api.get(
        "/products?featured=true"
      )

    return response.data
}

export const getLatestProducts =
  async () => {

    const response =
      await api.get(
        "/products?page=1&limit=8"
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