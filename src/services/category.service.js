import api from "@/lib/axios"

export const getCategories =
  async () => {

    const response =
      await api.get("/categories")

    return response.data
}

export const getCategoryById =
  async (id) => {

    const response =
      await api.get(
        `/categories/${id}`
      )

    return response.data
}

export const createCategory =
  async (data) => {

    const token =
      document.cookie
        .split("; ")
        .find((row) =>
          row.startsWith(
            "token="
          )
        )
        ?.split("=")[1]

    const response =
      await api.post(
        "/categories",
        data,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
               "Content-Type":
    "multipart/form-data"
          }
        }
      )

    return response.data
}

export const updateCategory =
  async (
    id,
    data
  ) => {

    const token =
      document.cookie
        .split("; ")
        .find((row) =>
          row.startsWith(
            "token="
          )
        )
        ?.split("=")[1]

    const response =
      await api.put(
        `/categories/${id}`,
        data,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
               "Content-Type":
    "multipart/form-data"
          }
        }
      )

    return response.data
}

export const deleteCategory =
  async (id) => {

    const token =
      document.cookie
        .split("; ")
        .find((row) =>
          row.startsWith(
            "token="
          )
        )
        ?.split("=")[1]

    const response =
      await api.delete(
        `/categories/${id}`,
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      )

    return response.data
}

export const assignProducts =
  async (
    categoryId,
    productIds
  ) => {

    const token =
      document.cookie
        .split("; ")
        .find((row) =>
          row.startsWith(
            "token="
          )
        )
        ?.split("=")[1]

    const response =
      await api.put(

        `/categories/${categoryId}/assign-products`,

        {
          productIds
        },

        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      )

    return response.data
}