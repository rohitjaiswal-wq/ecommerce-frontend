import api from "@/lib/axios"

const getToken = () =>
  document.cookie
    .split("; ")
    .find((row) =>
      row.startsWith("token=")
    )
    ?.split("=")[1]

export const addToWishlist =
  async (productId) => {

    const response =
      await api.post(

        "/wishlist",

        { productId },

        {
          headers: {
            Authorization:
              `Bearer ${getToken()}`
          }
        }
      )

    return response.data
}

export const getWishlist =
  async () => {

    const response =
      await api.get(

        "/wishlist",

        {
          headers: {
            Authorization:
              `Bearer ${getToken()}`
          }
        }
      )

    return response.data
}

export const removeWishlist =
  async (productId) => {

    const response =
      await api.delete(

        `/wishlist/${productId}`,

        {
          headers: {
            Authorization:
              `Bearer ${getToken()}`
          }
        }
      )

    return response.data
}

export const checkWishlist =
  async (productId) => {

    const response =
      await api.get(

        `/wishlist/check/${productId}`,

        {
          headers: {
            Authorization:
              `Bearer ${getToken()}`
          }
        }
      )

    return response.data
}