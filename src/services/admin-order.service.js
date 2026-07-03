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

export const getAdminOrders =
  async () => {

    const response =
      await api.get(
        "/admin/orders",
        {
          headers:
            getHeaders()
        }
      )

    return response.data
}

export const getAdminOrderById =
  async (id) => {

    const response =
      await api.get(
        `/admin/orders/${id}`,
        {
          headers:
            getHeaders()
        }
      )

    return response.data
}

export const updateOrderStatus =
  async (
    id,
    status
  ) => {

    const response =
      await api.put(
        `/admin/orders/${id}/status`,
        {
          status
        },
        {
          headers:
            getHeaders()
        }
      )

    return response.data
}