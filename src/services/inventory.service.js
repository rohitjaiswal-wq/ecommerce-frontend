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

export const getInventories =
  async () => {

    const response =

      await api.get(

        "/inventory",

        {

          headers:

            getHeaders()

        }

      )

    return response.data

}
export const getInventoryById =
  async (id) => {

    const response =

      await api.get(

        `/inventory/${id}`,

        {

          headers:

            getHeaders()

        }

      )

    return response.data

}

export const adjustInventory =
  async (data) => {

    const response =

      await api.post(

        "/inventory/adjust",

        data,

        {

          headers:

            getHeaders()

        }

      )

    return response.data

}

export const createInventory =
  async (data) => {

    const response =

      await api.post(

        "/inventory",

        data,

        {

          headers:

            getHeaders()

        }

      )

    return response.data

}
export const getInventoryHistory =
  async (inventoryId) => {

    const response =
      await api.get(

        `/inventory/history/${inventoryId}`,

        {
          headers:
            getHeaders()
        }

      )

    return response.data

}

export const deleteInventory =
  async (id) => {

    const response =
      await api.delete(

        `/inventory/${id}`,

        {
          headers:
            getHeaders()
        }

      )

    return response.data

}