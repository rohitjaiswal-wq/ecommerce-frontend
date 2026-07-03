import api from "@/lib/axios"

export const getProductAnalytics =
  async () => {

    const response =
      await api.get(
        "/dashboard/products"
      )

    return response.data
}
export const getCustomerAnalytics =
  async () => {

    const response =
      await api.get(
        "/dashboard/customers"
      )

    return response.data
}
export const getOrderAnalytics =
  async () => {

    const response =
      await api.get(
        "/dashboard/orders"
      )

    return response.data
}
export const getRevenueAnalytics =
  async () => {

    const response =
      await api.get(
        "/dashboard/revenue"
      )

    return response.data
}

export const getTopSellingProducts =
  async () => {

    const response =
      await api.get(
        "/dashboard/top-products"
      )

    return response.data
}
export const getLowStockProducts =
  async () => {

    const response =
      await api.get(
        "/dashboard/low-stock"
      )

    return response.data
}
export const getLatestCustomers =
  async () => {

    const response =
      await api.get(
        "/dashboard/latest-customers"
      )

    return response.data
}
export const getMonthlyOrdersAnalytics =
  async () => {

    const response =
      await api.get(
        "/dashboard/monthly-orders"
      )

    return response.data
}

export const getTopCustomers =
  async () => {

    const response =
      await api.get(
        "/dashboard/top-customers"
      )

    return response.data
}