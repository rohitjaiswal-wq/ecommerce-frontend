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

export const createPaymentSession =
  async (addressId) => {

    const response =
      await api.post(

        "/payment/create-session",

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