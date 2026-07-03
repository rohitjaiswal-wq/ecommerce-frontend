import api from "@/lib/axios"

/*
  CREATE OPTION
*/

export const createOption =
  async (
    productId,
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
      await api.post(

        `/product-options/${productId}`,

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
  CREATE OPTION VALUES
*/

export const createOptionValues =
  async (
    optionId,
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
      await api.post(

        `/product-options/values/${optionId}`,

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
  DELETE OPTION VALUE
*/

export const deleteOptionValue =
  async (valueId) => {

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

        `/product-options/values/${valueId}`,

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
  DELETE OPTION
*/

export const deleteOption =
  async (optionId) => {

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

        `/product-options/${optionId}`,

        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      )

    return response.data
}