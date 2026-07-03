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

export const createOrder =
  async (addressId) => {

    const response =
      await api.post(
        "/orders",
        {
          addressId
        },
        {
          headers:
            getHeaders()
        }
      )

    return response.data
}

export const getOrders =
  async () => {

    const response =
      await api.get(
        "/orders",
        {
          headers:
            getHeaders()
        }
      )

    return response.data
}
export const getOrderById =
  async (id) => {

    const response =
      await api.get(
        `/orders/${id}`,
        {
          headers:
            getHeaders()
        }
      )

    return response.data
}