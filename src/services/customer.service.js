import api from "@/lib/axios"

export const getCustomers =
  async () => {

    const response =
      await api.get(
        "/admin/customers"
      )

    return response.data
}

export const getCustomerById =
  async (id) => {

    const response =
      await api.get(
        `/admin/customers/${id}`
      )

    return response.data
}