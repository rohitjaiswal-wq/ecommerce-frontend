import api from "@/lib/axios"
import Cookies from "js-cookie"

export const getProfile =
  async () => {

    const token =
      Cookies.get("token")

    const response =
      await api.get(
        "/users/profile",
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      )

    return response.data
}

export const updateProfile =
  async (name) => {

    const token =
      Cookies.get("token")

    const response =
      await api.put(
        "/users/profile",
        {
          name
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