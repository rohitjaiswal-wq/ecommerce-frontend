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

export const getAddresses =
  async () => {

    const response =
      await api.get(
        "/addresses",
        {
          headers:
            getHeaders()
        }
      )

    return response.data
}

export const createAddress =
  async (data) => {

    const response =
      await api.post(
        "/addresses",
        data,
        {
          headers:
            getHeaders()
        }
      )

    return response.data
}

export const updateAddress =
  async (
    id,
    data
  ) => {

    const response =
      await api.put(
        `/addresses/${id}`,
        data,
        {
          headers:
            getHeaders()
        }
      )

    return response.data
}

export const deleteAddress =
  async (id) => {

    const response =
      await api.delete(
        `/addresses/${id}`,
        {
          headers:
            getHeaders()
        }
      )

    return response.data
}