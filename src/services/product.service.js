import api from "@/lib/axios"
export const getProducts =
  async (
    search = "",
    status="",
    page=1
  ) => {

    const response =
      await api.get(

        `/products?search=${search}&status=${status}&page=${page}&limit=10`
      )

    return response.data
}
export const getAllProducts =
  async () => {

    const response =
      await api.get(
        "/products/all"
      )

    return response.data
}
export const getProductById = async (
  id
) => {
  const response = await api.get(
    `/products/${id}`
  )

  return response.data
}

export const createProduct = async (
  data
) => {
  const token =
    document.cookie
      .split("; ")
      .find((row) =>
        row.startsWith("token=")
      )
      ?.split("=")[1]

  const response = await api.post(
    "/products",
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
          "Content-Type":
    "multipart/form-data"

      }
    }
  )

  return response.data
}

export const updateProduct = async (
  id,
  data
) => {

  const token =
    document.cookie
      .split("; ")
      .find((row) =>
        row.startsWith("token=")
      )
      ?.split("=")[1]

  /*
    CREATE FORMDATA
  */

  const formData =
    new FormData()

  /*
    BASIC FIELDS
  */

  formData.append(
    "title",
    data.title
  )

  formData.append(
    "slug",
    data.slug
  )

  formData.append(
    "description",
    data.description
  )

  formData.append(
    "shortDescription",
    data.shortDescription
  )

  formData.append(
    "sku",
    data.sku
  )

  formData.append(
    "status",
    data.status
  )

  formData.append(
    "isFeatured",
    data.isFeatured
  )

  /*
    SIMPLE PRODUCT
  */

  formData.append(
    "price",
    data.price || 0
  )

  formData.append(
    "stock",
    data.stock || 0
  )
  formData.append(
  "weight",
  data.weight || ""
)

formData.append(
  "length",
  data.length || ""
)

formData.append(
  "width",
  data.width || ""
)

formData.append(
  "height",
  data.height || ""
)

formData.append(
  "metaTitle",
  data.metaTitle || ""
)

formData.append(
  "metaDescription",
  data.metaDescription || ""
)

formData.append(
  "imageUrls",
  JSON.stringify(
    data.imageUrls || []
  )
)
for (
  let pair of formData.entries()
) {

  console.log(
    pair[0],
    pair[1]
  )
}
  /*
    IMAGES
  */

  if (data.images?.length > 0) {

    data.images.forEach(
      (image) => {

        formData.append(
          "images",
          image
        )
      }
    )
  }

  /*
    REQUEST
  */

  const response =
    await api.put(

      `/products/${id}`,

      formData,
      

      {
        headers: {

          Authorization:
            `Bearer ${token}`,

          "Content-Type":
            "multipart/form-data"
        }
      }
      
    )
    for (const pair of formData.entries()) {

  console.log(
    "FORMDATAPair:",
    pair[0],
    pair[1]
  )

}

  return response.data
}

export const deleteProduct = async (
  id
) => {
  const token =
    document.cookie
      .split("; ")
      .find((row) =>
        row.startsWith("token=")
      )
      ?.split("=")[1]

  const response = await api.delete(
    `/products/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  )

  return response.data
}

export const getRelatedProducts =
  async (productId) => {
console.log("Calling Related API:", productId)
    const response =
      await api.get(
        `/products/${productId}/related`
      )
console.log(response.data , "it come from sertive")
    return response.data

}