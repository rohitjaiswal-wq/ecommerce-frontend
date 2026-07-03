"use client"

import {
  useEffect,
  useState
} from "react"
import {

  createOption,

  createOptionValues,
  deleteOptionValue,
  deleteOption

} from "@/services/productOptionApi"

import {

  getVariants,

  generateVariants,

  updateVariant,

  deleteVariant,
  setDefaultVariant

} from "@/services/productVariantApi"
export default function ProductModal({
  isOpen,
  onClose,
  onSubmit,
  initialData
}) {
 const initialFormData = {

  title: "",

  slug: "",

  description: "",

  shortDescription: "",

  sku: "",

  price: "",

  // stock: "",

  status: "DRAFT",

  isFeatured: false,

  thumbnail: "",

  images: [],

  imageUrls: [],
weight: "",
length: "",
width: "",
height: "",
metaTitle: "",
metaDescription: "",
}


const [formData, setFormData] =
  useState(initialFormData)
   
  const [optionName, setOptionName] =
    useState("")

  const [optionValues, setOptionValues] =
    useState("")

  const [variants, setVariants] =
    useState([])
  const [variantOptions,
    setVariantOptions] =
    useState([])
    const [variantCombinations,
  setVariantCombinations] =
    useState([])
    const [hasVariants,
  setHasVariants] =
    useState(false)
  const [urlInput, setUrlInput] =
    useState("")
  useEffect(() => {

    if (initialData) {
       console.log(
      "INITIAL DATA:",
      initialData
    )

      setFormData({
        title:
          initialData.title || "",

        slug:
          initialData.slug || "",

        description:
          initialData.description ||
          "",

        shortDescription:
          initialData.shortDescription ||
          "",

        sku:
          initialData.sku || "",

        price:
          initialData.price || "",

        // comparePrice:
        //   initialData.comparePrice ||
        //   "",

        // stock:
        //   initialData.stock || "",

        status:
          initialData.status ||
          "DRAFT",

        isFeatured:
          initialData.isFeatured ||
          false,

        thumbnail:
          initialData.thumbnail ||
          "",

        imageUrls:
          initialData.images?.map(
            (img) => img.url
          ) || [],
          weight: initialData.weight || "",
length: initialData.length || "",
width: initialData.width || "",
height: initialData.height || "",
metaTitle: initialData.metaTitle || "",
metaDescription:
  initialData.metaDescription || "",

        images: []
      })
    }
    /*
  LOAD OPTIONS
*/

if (initialData?.options) {

  const formattedOptions =

    initialData.options.map(
      (option) => ({

        id: option.id,

        name: option.name,

        values:
          option.values.map(
            (value) => ({

              id: value.id,

              value: value.value
            })
          )
      })
    )

  setVariantOptions(
    formattedOptions
  )
}
/*
  CHECK HAS VARIANTS
*/

/*
  HAS REAL VARIANTS
*/

if (
  initialData?.variants?.length > 1
) {

  setHasVariants(true)

} else {

  setHasVariants(false)
}
   if (initialData?.variants) {
console.log(initialData)
  setVariants(
    initialData.variants
  )

  /*
    FORMAT VARIANTS
    FOR TABLE UI
  */

  const formattedVariants =

    initialData.variants.map(
      (variant) => {

        const combination = {}

        variant.values.forEach(
          (item) => {

            combination[
              item.optionValue
                .option.name
            ] =
              item.optionValue.value
          }
        )

        return {

  id: variant.id,

  combination,

  sku: variant.sku,

  stock:
    variant.stock,

  price:
    variant.price,

  isDefault:
    variant.isDefault
}
      }
    )

  setVariantCombinations(
    formattedVariants
  )
}

  }, [initialData])
  const generateCombinations =
  (options) => {

    if (!options.length) {
      return []
    }

    let result =
      options[0].values.map(
        (value) => ({
          [options[0].name]:
            value
        })
      )

    for (
      let i = 1;
      i < options.length;
      i++
    ) {

      const currentOption =
        options[i]

      const temp = []

      result.forEach(
        (combination) => {

          currentOption.values.forEach(
            (value) => {

              temp.push({

                ...combination,

                [currentOption.name]:
                  value
              })
            }
          )
        }
      )

      result = temp
    }

    return result
}
 const handleAddOption = () => {

  if (
    !optionName ||
    !optionValues
  ) {
    return
  }

  const valuesArray =
    optionValues

      .split(",")

      .map((value) =>
        value.trim()
      )

  const updatedOptions = [

    ...variantOptions,

    {
      name: optionName,

      values: valuesArray
    }
  ]

  /*
    UPDATE OPTIONS
  */

  setVariantOptions(
    updatedOptions
  )

  /*
    GENERATE COMBINATIONS
  */

  const combinations =
    generateCombinations(
      updatedOptions
    )

  /*
    CREATE VARIANT ROWS
  */

  const formattedVariants =
    combinations.map(
      (combination) => ({

        combination,

        sku:
  `${formData.sku || formData.slug}` +

  "-" +

Object.values(
  combination
)

  .map((item) =>

    typeof item === "string"

      ? item

      : item.value
  )

  .join("-")
    .replace(/\s/g, "")
    .toUpperCase(),

        stock: 0,

        price: 0
      })
    )

  setVariantCombinations(
    formattedVariants
  )

  /*
    RESET INPUTS
  */

  setOptionName("")

  setOptionValues("")
}

  const handleChange = (e) => {
    const {
      name,
      value,
      type,
      checked
    } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : value
    }))
  }

const handleSubmit = (e) => {

  e.preventDefault()

  /*
    SIMPLE PRODUCT
  */

  if (!hasVariants) {

    onSubmit({

      title: formData.title,

      slug: formData.slug,

      description:
        formData.description,

      shortDescription:
        formData.shortDescription,

      sku: formData.sku,

      status: formData.status,

      isFeatured:
        formData.isFeatured,

      /*
        IMPORTANT
      */
     weight: formData.weight,
length: formData.length,
width: formData.width,
height: formData.height,
metaTitle:
  formData.metaTitle,
metaDescription:
  formData.metaDescription,

      price:
        formData.price,

      // stock:
      //   formData.stock,

      images:
        formData.images || [],
         imageUrls: formData.imageUrls || []

    })
    /*
  RESET FORM
*/

setFormData(
  initialFormData
)

setVariantOptions([])

setVariantCombinations([])

setHasVariants(false)

     return
  }

  /*
    VARIANT PRODUCT
  */

  onSubmit({

    title: formData.title,

    slug: formData.slug,

    description:
      formData.description,

    shortDescription:
      formData.shortDescription,

    sku: formData.sku,
      price: formData.price,
      //stock: formData.stock,

    status: formData.status,

    isFeatured:
      formData.isFeatured,
      weight: formData.weight,
length: formData.length,
width: formData.width,
height: formData.height,
metaTitle:
  formData.metaTitle,
metaDescription:
  formData.metaDescription,

    images:
      formData.images || [],
      imageUrls: formData.imageUrls || [],

    variantOptions,

    variantCombinations
  })
}

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#111111] text-white w-full max-w-3xl rounded-2xl border border-gray-800">

        {/* Header */}

        <div className="flex items-center justify-between p-6 border-b border-gray-800 sticky top-0 bg-[#111111] z-10 rounded-t-2xl">
          <h2 className="text-2xl font-bold">
            {initialData
              ? "Edit Product"
              : "Create Product"}
          </h2>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-xl"
          >
            ✕
          </button>
        </div>

        {/* Body */}

        <form
          onSubmit={handleSubmit}
          className="p-6 space-y-5 max-h-[80vh] overflow-y-auto"
        >
          <div>
            <label className="block mb-2 text-sm text-gray-400">
              Product Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full bg-black border border-gray-700 rounded-lg p-3 outline-none"
              placeholder="iPhone 16"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm text-gray-400">
              Slug
            </label>

            <input
              type="text"
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              className="w-full bg-black border border-gray-700 rounded-lg p-3 outline-none"
              placeholder="iphone-16"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm text-gray-400">
              Description
            </label>

            <textarea
              rows={4}
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full bg-black border border-gray-700 rounded-lg p-3 outline-none"
              placeholder="Product description"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm text-gray-400">
              Short Description
            </label>

            <textarea
              rows={2}
              name="shortDescription"
              value={
                formData.shortDescription
              }
              onChange={handleChange}
              className="w-full bg-black border border-gray-700 rounded-lg p-3 outline-none"
              placeholder="Short description"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 text-sm text-gray-400">
                SKU
              </label>

              <input
                type="text"
                name="sku"
                value={formData.sku}
                onChange={handleChange}
                className="w-full bg-black border border-gray-700 rounded-lg p-3 outline-none"
                placeholder="IPHONE16"
              />
            </div>

            {/* <div>
              <label className="block mb-2 text-sm text-gray-400">
                Stock
              </label>

              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                className="w-full bg-black border border-gray-700 rounded-lg p-3 outline-none"
                placeholder="10"
              />
            </div> */}
          </div>

          {/* <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 text-sm text-gray-400">
                Price
              </label>

              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="w-full bg-black border border-gray-700 rounded-lg p-3 outline-none"
                placeholder="1000"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-400">
                Compare Price
              </label>

              <input
                type="number"
                name="comparePrice"
                value={
                  formData.comparePrice
                }
                onChange={handleChange}
                className="w-full bg-black border border-gray-700 rounded-lg p-3 outline-none"
                placeholder="1200"
              />
            </div>
          </div> */}

          <div>
            {/* <label className="block mb-2 text-sm text-gray-400">
              Thumbnail URL
            </label> */}
            <div>

              <label className="block mb-3 text-sm text-gray-400">
                Product Media
              </label>

              {/* Existing Images */}

              {/* Product Media Preview */}

              {(
                formData.imageUrls?.length > 0 ||
                formData.images?.length > 0
              ) && (

                  <div className="grid grid-cols-4 gap-4 mb-6">

                    {/* URL Images */}

                    {formData.imageUrls.map(
                      (url, index) => (

                        <div
                          key={`url-${index}`}
                          className="relative group rounded-xl overflow-hidden border border-gray-800 bg-black"
                        >

                          <img
                            src={url}
                            alt="Product"
                            className="w-full h-28 object-cover"
                          />

                          <button
                            type="button"
                            onClick={() => {

                              const updatedImages =
                                formData.imageUrls.filter(
                                  (_, i) =>
                                    i !== index
                                )

                              setFormData(
                                (prev) => ({
                                  ...prev,
                                  imageUrls:
                                    updatedImages
                                })
                              )
                            }}
                            className="absolute top-2 right-2 bg-red-500 text-white w-7 h-7 rounded-full hidden group-hover:flex items-center justify-center text-sm"
                          >
                            ✕
                          </button>
                        </div>
                      )
                    )}

                    {/* Local Images */}

                    {formData.images.map(
                      (file, index) => (

                        <div
                          key={`file-${index}`}
                          className="relative group rounded-xl overflow-hidden border border-gray-800 bg-black"
                        >

                          <img
                            src={URL.createObjectURL(
                              file
                            )}
                            alt="Preview"
                            className="w-full h-28 object-cover"
                          />

                          <button
                            type="button"
                            onClick={() => {

                              const updatedFiles =
                                formData.images.filter(
                                  (_, i) =>
                                    i !== index
                                )

                              setFormData(
                                (prev) => ({
                                  ...prev,
                                  images:
                                    updatedFiles
                                })
                              )
                            }}
                            className="absolute top-2 right-2 bg-red-500 text-white w-7 h-7 rounded-full hidden group-hover:flex items-center justify-center text-sm"
                          >
                            ✕
                          </button>
                        </div>
                      )
                    )}

                  </div>
                )}

              {/* Upload Box */}

              <label className="border-2 border-dashed border-gray-700 rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-white transition bg-[#0d0d0d]">

                <div className="text-5xl mb-4">
                  📸
                </div>

                <h3 className="text-lg font-semibold mb-2">
                  Upload Product Images
                </h3>

                <p className="text-sm text-gray-400 mb-4">
                  Drag & drop images here or click to browse
                </p>

                <span className="bg-white text-black px-5 py-2 rounded-lg text-sm font-medium">
                  Choose Files
                </span>

                <input
                  type="file"
                  multiple
                  hidden
                  onChange={(e) => {

                    const files =
                      Array.from(
                        e.target.files
                      )

                    setFormData((prev) => ({
                      ...prev,
                      images: files
                    }))
                  }}
                />
              </label>

              {/* Local Preview */}

              {/* {formData.images?.length >
    0 && (

    <div className="grid grid-cols-4 gap-4 mt-6">

      {formData.images.map(
        (file, index) => (

          <div
            key={index}
            className="relative rounded-xl overflow-hidden border border-gray-800"
          >

            <img
              src={URL.createObjectURL(
                file
              )}
              alt="Preview"
              className="w-full h-28 object-cover"
            />
          </div>
        )
      )}
    </div>
  )} */}

              {/* URL Input */}

              <div className="mt-8">

                <div className="border border-gray-800 rounded-2xl p-6 bg-[#0d0d0d]">

                  <div className="flex items-center gap-3 mb-4">

                    <div className="w-12 h-12 rounded-xl bg-black border border-gray-700 flex items-center justify-center text-2xl">
                      🔗
                    </div>

                    <div>
                      <h3 className="font-semibold text-lg">
                        Add Image URLs
                      </h3>

                      <p className="text-sm text-gray-400">
                        Paste one or multiple image URLs
                      </p>
                    </div>

                  </div>

                  <textarea
                    value={urlInput}
                    onChange={(e) =>
                      setUrlInput(e.target.value)
                    }
                    placeholder={`https://example.com/image1.jpg
https://example.com/image2.jpg`}
                    className="w-full bg-black border border-gray-700 rounded-xl p-4 outline-none focus:border-white transition min-h-[120px]"
                  />

                  <button
                    type="button"
                    onClick={() => {

                      const urls =
                        urlInput
                          .split("\n")
                          .map((url) => url.trim())
                          .filter(Boolean)

                      setFormData((prev) => ({
                        ...prev,

                        imageUrls: [
                          ...prev.imageUrls,
                          ...urls
                        ]
                      }))

                      setUrlInput("")
                    }}
                    className="mt-4 bg-white text-black px-5 py-2 rounded-lg font-medium"
                  >
                    Add URLs
                  </button>

                  <div className="mt-3 text-xs text-gray-500">
                    Supported:
                    JPG, PNG, WEBP
                  </div>

                </div>

              </div>

            </div>
           
          </div>
          {/* PRODUCT DIMENSIONS */}

<div className="grid grid-cols-2 gap-4">

  <div>
    <label className="block mb-2 text-sm text-gray-400">
      Weight
    </label>

    <input
      type="number"
      name="weight"
      value={formData.weight}
      onChange={handleChange}
      className="w-full bg-black border border-gray-700 rounded-lg p-3"
      placeholder="500"
    />
  </div>

  <div>
    <label className="block mb-2 text-sm text-gray-400">
      Length
    </label>

    <input
      type="number"
      name="length"
      value={formData.length}
      onChange={handleChange}
      className="w-full bg-black border border-gray-700 rounded-lg p-3"
      placeholder="20"
    />
  </div>

  <div>
    <label className="block mb-2 text-sm text-gray-400">
      Width
    </label>

    <input
      type="number"
      name="width"
      value={formData.width}
      onChange={handleChange}
      className="w-full bg-black border border-gray-700 rounded-lg p-3"
      placeholder="15"
    />
  </div>

  <div>
    <label className="block mb-2 text-sm text-gray-400">
      Height
    </label>

    <input
      type="number"
      name="height"
      value={formData.height}
      onChange={handleChange}
      className="w-full bg-black border border-gray-700 rounded-lg p-3"
      placeholder="10"
    />
  </div>

</div>

{/* SEO */}

<div>
  <label className="block mb-2 text-sm text-gray-400">
    Meta Title
  </label>

  <input
    type="text"
    name="metaTitle"
    value={formData.metaTitle}
    onChange={handleChange}
    className="w-full bg-black border border-gray-700 rounded-lg p-3"
    placeholder="SEO Title"
  />
</div>

<div>
  <label className="block mb-2 text-sm text-gray-400">
    Meta Description
  </label>

  <textarea
    rows={3}
    name="metaDescription"
    value={formData.metaDescription}
    onChange={handleChange}
    className="w-full bg-black border border-gray-700 rounded-lg p-3"
    placeholder="SEO Description"
  />
</div>

          <div>
            <label className="block mb-2 text-sm text-gray-400">
              Status
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full bg-black border border-gray-700 rounded-lg p-3 outline-none"
            >
              <option value="DRAFT">
                Draft
              </option>

              <option value="ACTIVE">
                Active
              </option>

              <option value="ARCHIVED">
                Archived
              </option>
            </select>
          </div>
{/* HAS VARIANTS */}

<div className="flex items-center gap-3">

  <input
    type="checkbox"

    checked={hasVariants}

    onChange={(e) =>
      setHasVariants(
        e.target.checked
      )
    }
  />

  <label>
    This product has variants
  </label>

</div>
{
  !hasVariants && (

    <div className="grid grid-cols-2 gap-4 mt-6">

      {/* PRICE */}

      <div>

        <label className="block mb-2 text-sm text-gray-400">
          Price
        </label>

        <input
          type="number"

          name="price"

          value={formData.price}

          onChange={handleChange}

          className="w-full bg-black border border-gray-700 rounded-lg p-3 outline-none"

          placeholder="999"
        />

      </div>

      {/* STOCK */}

      {/* <div>

        <label className="block mb-2 text-sm text-gray-400">
          Stock
        </label>

        <input
          type="number"

          name="stock"

          value={formData.stock}

          onChange={handleChange}

          className="w-full bg-black border border-gray-700 rounded-lg p-3 outline-none"

          placeholder="10"
        />

      </div> */}

    </div>
  )
}

          {/* =========================
    VARIANT SECTION
========================= */}
{
  hasVariants && (
<div className="mt-10 border border-gray-800 rounded-2xl p-6 bg-[#0d0d0d]">

  <h2 className="text-xl font-semibold mb-6">
    Product Variants
  </h2>

  {/* OPTION NAME */}

  <input
    type="text"

    placeholder="Option Name (Color, RAM, Storage)"

    value={optionName}

    onChange={(e) =>
      setOptionName(
        e.target.value
      )
    }

    className="w-full bg-black border border-gray-700 rounded-lg p-3 mb-4 outline-none"
  />

  {/* OPTION VALUES */}

  <input
    type="text"

    placeholder="Values separated by comma"

    value={optionValues}

    onChange={(e) =>
      setOptionValues(
        e.target.value
      )
    }

    className="w-full bg-black border border-gray-700 rounded-lg p-3 mb-4 outline-none"
  />

  {/* BUTTONS */}

  <div className="flex gap-4">

    {/* ADD OPTION */}

    <button
      type="button"

      onClick={
        handleAddOption
      }

      className="bg-white text-black px-5 py-3 rounded-lg font-medium"
    >
      Add Option
    </button>

  </div>

  {/* ADDED OPTIONS */}
  {/* =========================
    VARIANT TABLE
========================= */}

{
  variantCombinations.length > 0 && (

    <div className="mt-10">

      <h3 className="text-xl font-semibold mb-4">

        Product Variants

      </h3>

      <div className="overflow-x-auto border border-gray-800 rounded-2xl">

        <table className="w-full">

          <thead className="bg-[#111111]">

            <tr>

              <th className="text-left p-4">
                Variant
              </th>

              <th className="text-left p-4">
                SKU
              </th>

              {/* <th className="text-left p-4">
                Stock
              </th> */}

              <th className="text-left p-4">
                Price (₹)
              </th>
              
              <th className="text-left p-4">
              Actions
            </th>

            </tr>

          </thead>

          <tbody>

            {
              variantCombinations.map(
                (
                  variant,
                  index
                ) => (

                  <tr
                    key={index}

                    className="border-t border-gray-800"
                  >

                    {/* VARIANT NAME */}

                    <td className="p-4">

                    {
  Object.values(
    variant.combination
  )

    .map((item) =>

      typeof item === "string"

        ? item

        : item.value
    )

    .join(" / ")
}

                    </td>

                    {/* SKU */}

                    <td className="p-4">

                      <input
                        type="text"

                        value={variant.sku}

                        onChange={(e) => {

                          const updated =
                            [
                              ...variantCombinations
                            ]

                          updated[index].sku =
                            e.target.value

                          setVariantCombinations(
                            updated
                          )
                        }}

                        className="bg-black border border-gray-700 rounded-lg px-3 py-2 w-full"
                      />

                    </td>

                    {/* STOCK */}

                    {/* <td className="p-4">

                      <input
                        type="number"

                        value={variant.stock}

                        onChange={(e) => {

                          const updated =
                            [
                              ...variantCombinations
                            ]

                          updated[index].stock =
                            Number(
                              e.target.value
                            )

                          setVariantCombinations(
                            updated
                          )
                        }}

                        className="bg-black border border-gray-700 rounded-lg px-3 py-2 w-28"
                      />

                    </td> */}

                    {/* PRICE */}
                    {/* ACTIONS */}



                    <td className="p-4">

                      <input
                        type="number"

                        value={variant.price}

                        onChange={(e) => {

                          const updated =
                            [
                              ...variantCombinations
                            ]

                          updated[index].price =
                            Number(
                              e.target.value
                            )

                          setVariantCombinations(
                            updated
                          )
                        }}

                        className="bg-black border border-gray-700 rounded-lg px-3 py-2 w-32"
                      />

                    </td>
                    <td className="p-4">

  <button
    type="button"

    onClick={async () => {

      /*
        DELETE FROM DATABASE
      */

      if (variant.id) {

        await deleteVariant(
          variant.id
        )
      }

      /*
        REMOVE FROM UI
      */

      const updatedVariants =

        variantCombinations.filter(
          (_, i) =>
            i !== index
        )

      setVariantCombinations(
        updatedVariants
      )
    }}

    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
  >
    Delete
  </button>

</td>

                  </tr>
                )
              )
            }

          </tbody>

        </table>

      </div>

    </div>
  )
}

  {
    variantOptions.length > 0 && (

      <div className="mt-8 space-y-4">

        {
          variantOptions.map(
            (option, index) => (

              <div
                key={index}

                className="border border-gray-800 rounded-xl p-4 bg-black"
              >

               <div className="flex items-center justify-between mb-3">

  <h3 className="font-semibold text-lg">
    {option.name}
  </h3>

  {/* DELETE OPTION */}

  <button
    type="button"

    onClick={async () => {

      /*
        EDIT MODE
      */

      if (
        initialData?.id &&
        option.id
      ) {

        await deleteOption(
          option.id
        )
      }

      /*
        REMOVE OPTION
      */

      const updatedOptions =

        variantOptions.filter(
          (_, optIndex) =>

            optIndex !== index
        )

      setVariantOptions(
        updatedOptions
      )

      /*
        REGENERATE VARIANTS
      */

      const combinations =

        generateCombinations(
          updatedOptions
        )

      const formattedVariants =

        combinations.map(
          (combination) => ({

            combination,

            sku:
              Object.values(
                combination
              )

                .map((item) =>

                  typeof item ===
                  "string"

                    ? item

                    : item.value
                )

                .join("-")

                .replace(/\s/g, "")
                .toUpperCase(),

            stock: 0,

            price: 0
          })
        )

      setVariantCombinations(
        formattedVariants
      )
    }}

    className="text-red-400 hover:text-red-500 text-sm"
  >
    Delete Option
  </button>

</div>

                <div className="flex flex-wrap gap-2">

                  {
                    option.values.map(
                      (
                        value,
                        valueIndex
                      ) => (

                       <div
  key={valueIndex}

  className="bg-gray-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
>

  <span>
   {
  typeof value === "string"

    ? value

    : value.value
}
  </span>

  {/* DELETE VALUE */}

  <button
    type="button"

    onClick={async () => {

      /*
        EDIT MODE
      */

      if (
        initialData?.id &&
        value.id
      ) {

        await deleteOptionValue(
          value.id
        )
      }

      /*
        REMOVE VALUE
      */

      const updatedOptions =

        variantOptions.map(
          (opt, optIndex) => {

            if (
              optIndex === index
            ) {

              return {

                ...opt,

                values:
                  opt.values.filter(
                    (
                      _,
                      valIndex
                    ) =>

                      valIndex !==
                      valueIndex
                  )
              }
            }

            return opt
          }
        )

      /*
        REMOVE EMPTY OPTIONS
      */

      const cleanedOptions =

        updatedOptions.filter(
          (option) =>

            option.values.length > 0
        )

      setVariantOptions(
        cleanedOptions
      )

      /*
        REGENERATE VARIANTS
      */

      const combinations =

        generateCombinations(
          cleanedOptions
        )

      const formattedVariants =

        combinations.map(
          (combination) => ({

            combination,

            sku:
              Object.values(
                combination
              )
                .join("-")
                .replace(/\s/g, "")
                .toUpperCase(),

            stock: 0,

            price: 0
          })
        )

      setVariantCombinations(
        formattedVariants
      )
    }}

    className="text-red-400 hover:text-red-500"
  >
    ×
  </button>

</div>
                      )
                    )
                  }

                </div>

              </div>
            )
          )
        }

      </div>
    )
  }

</div>
)}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              name="isFeatured"
              checked={formData.isFeatured}
              onChange={handleChange}
            />

            <label>
              Featured Product
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="border border-gray-700 px-5 py-3 rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-white text-black px-5 py-3 rounded-lg font-medium"
            >
              Save Product
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}