import api from "@/lib/axios"

export const getProductReviews =
  async (productId) => {

    const response =
      await api.get(
        `/reviews/${productId}`
      )

    return response.data
}

export const createReview =
  async (data) => {

    const token =
      document.cookie
        .split("; ")
        .find((row) =>
          row.startsWith("token=")
        )
        ?.split("=")[1]

    const response =
      await api.post(

        "/reviews",

        data,

        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      )

    return response.data
}

export const updateReview =
  async (
    reviewId,
    data
  ) => {

    const token =
      document.cookie
        .split("; ")
        .find((row) =>
          row.startsWith("token=")
        )
        ?.split("=")[1]

    const response =
      await api.put(

        `/reviews/${reviewId}`,

        data,

        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      )

    return response.data
}

export const deleteReview =
  async (reviewId) => {

    const token =
      document.cookie
        .split("; ")
        .find((row) =>
          row.startsWith("token=")
        )
        ?.split("=")[1]

    const response =
      await api.delete(

        `/reviews/${reviewId}`,

        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      )

    return response.data
}

export const canReviewProduct =
  async (productId) => {

    const token =
      document.cookie
        .split("; ")
        .find((row) =>
          row.startsWith("token=")
        )
        ?.split("=")[1]

    const response =
      await api.get(

        `/reviews/can-review/${productId}`,

        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      )

    return response.data
}