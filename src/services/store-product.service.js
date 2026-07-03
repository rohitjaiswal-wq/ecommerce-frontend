import api from "@/lib/axios"

export const getProducts =
  async (
    search = "",
    page = 1
  ) => {

    const response =
      await api.get(
        `/products?search=${search}&page=${page}&limit=12`
      )

    return response.data
}

export const getProductBySlug =
  async (slug) => {

    const response =
      await api.get(
        `/products/slug/${slug}`
      )

    return response.data
}