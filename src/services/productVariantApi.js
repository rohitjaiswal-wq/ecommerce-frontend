import api from "@/lib/axios"

/*
  GET VARIANTS
*/

export const getVariants =
  async (productId) => {

    const response =
      await api.get(

        `/product-variants/${productId}`
      )

    return response.data
}

/*
  GENERATE VARIANTS
*/

export const generateVariants =
  async (productId) => {

    const token =
      document.cookie
        .split("; ")
        .find((row) =>
          row.startsWith(
            "token="
          )
        )
        ?.split("=")[1]

    const response =
      await api.post(

        `/product-variants/generate/${productId}`,

        {},

        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      )

    return response.data
}

/*
  UPDATE VARIANT
*/

export const updateVariant =
  async (
    variantId,
    data
  ) => {

    const token =
      document.cookie
        .split("; ")
        .find((row) =>
          row.startsWith(
            "token="
          )
        )
        ?.split("=")[1]

    const response =
      await api.put(

        `/product-variants/${variantId}`,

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

/*
  DELETE VARIANT
*/

export const deleteVariant =
  async (variantId) => {

    const token =
      document.cookie
        .split("; ")
        .find((row) =>
          row.startsWith(
            "token="
          )
        )
        ?.split("=")[1]

    const response =
      await api.delete(

        `/product-variants/${variantId}`,

        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      )

    return response.data
}


/*
  SET DEFAULT VARIANT
*/

export const setDefaultVariant =
  async (variantId) => {

    const token =
      document.cookie
        .split("; ")
        .find((row) =>
          row.startsWith(
            "token="
          )
        )
        ?.split("=")[1]

    const response =
      await api.put(

        `/product-variants/default/${variantId}`,

        {},

        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      )

    return response.data
}