import api from "@/lib/axios"

export const exportProducts =
  async () => {

    const response =
      await api.get(
        "/export/products",
        {
          responseType:
            "blob"
        }
      )

    return response.data
}