import api from "@/lib/axios"
import Cookies from "js-cookie"

const getHeaders = () => {

  const token =
    Cookies.get("token")

  return {
    Authorization:
      `Bearer ${token}`
  }
}

export const addToCart =
  async (data) => {

    const response =
      await api.post(
        "/cart/add",
        data,
        {
          headers:
            getHeaders()
        }
      )

    return response.data
}

export const getCart =
  async () => {

    const response =
      await api.get(
        "/cart",
        {
          headers:
            getHeaders()
        }
      )

    return response.data
}

export const updateCartItem =
  async (
    itemId,
    quantity
  ) => {

    const response =
      await api.put(
        `/cart/item/${itemId}`,
        { quantity },
        {
          headers:
            getHeaders()
        }
      )

    return response.data
}

export const deleteCartItem =
  async (itemId) => {

    const response =
      await api.delete(
        `/cart/item/${itemId}`,
        {
          headers:
            getHeaders()
        }
      )

    return response.data
}