"use client";

import { useEffect, useState } from "react";
import {

getInventories,

createInventory

}

from "@/services/inventory.service"
import {
  getAllProducts
} from "@/services/product.service";


export default function AddStockModal({

  onClose,

  onSuccess

}) {

  const [

    products,

    setProducts

  ] = useState([]);

  const [

    selectedProduct,

    setSelectedProduct

  ] = useState(null);

  const [

    selectedVariant,

    setSelectedVariant

  ] = useState(null);

  const [

    warehouse,

    setWarehouse

  ] = useState("MAIN");

  const [

    stock,

    setStock

  ] = useState("");

  const [

    loading,

    setLoading

  ] = useState(false);


const [inventories,setInventories] = useState([])
const [search,setSearch] = useState("")
const filteredProducts =

products.filter(

(product)=>

product.title

.toLowerCase()

.includes(

search.toLowerCase()

)

)
  const fetchProducts =
    async () => {

      try {

        const response =

          await getAllProducts();

        setProducts(

          response.products

        );

      }

      catch (error) {

        console.log(error);

      }

  };
const fetchInventories =
async ()=>{

const response =

await getInventories()

setInventories(

response.inventories

)

}

  useEffect(() => {

    fetchProducts();
    fetchInventories()

  }, []);





  const handleSubmit =
    async (e) => {

      e.preventDefault();

      if (!selectedProduct) {

        return alert(

          "Please select product"

        );

      }

      try {

        setLoading(true);

        await createInventory({

          productId:

            selectedProduct.id,

          variantId:

            selectedVariant

              ?

              selectedVariant.id

              :

              null,

          warehouse,

          onHand:

            Number(stock)

        });

        onSuccess();

        onClose();

      }

      catch (error) {

        alert(

          error.response?.data?.message ||

          "Something went wrong"

        );

      }

      finally {

        setLoading(false);

      }

  };


  return (

<div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

<div className="bg-[#111] w-[550px] rounded-2xl p-8 border border-gray-800">

<h2 className="text-3xl font-bold mb-8">

Add Inventory

</h2>


<form onSubmit={handleSubmit}>

<div className="mb-5">

<input

type="text"

placeholder="Search Product"

value={search}

onChange={(e)=>

setSearch(

e.target.value

)

}

className="

w-full

bg-[#1a1a1a]

border

border-gray-700

rounded-xl

p-3

outline-none

"

/>

</div>
{/* Product */}



<div

className="

max-h-[300px]

overflow-y-auto

space-y-4

mb-6

"

>

{

filteredProducts.map(

(product)=>{

const productExists =

inventories.some(

(inv)=>

inv.productId === product.id

&&

inv.variantId === null

)

return (

<div

key={product.id}

className="

border

border-gray-800

rounded-xl

p-4

"

>

<p className="font-semibold mb-3">

{

product.title

}

</p>

{

product?.variants?.length > 0

?

(

<div className="space-y-2">

{

product.variants.map(

(variant)=>{

const variantExists =

inventories.some(

(inv)=>

inv.productId === product.id

&&

inv.variantId === variant.id

)

return (

<button

type="button"

key={variant.id}

disabled={variantExists}

onClick={()=>{

setSelectedProduct(

product

)

setSelectedVariant(

variant

)

}}

className={`

w-full

text-left

px-4

py-3

rounded-xl

border

transition

${

variantExists

?

"bg-gray-900 text-gray-500 cursor-not-allowed"

:

selectedVariant?.id

===

variant.id

?

"bg-white text-black"

:

"border-gray-700 hover:border-gray-500"

}

`}

>

{variant.sku}

{

variantExists

&&

" (Already Added)"

}

</button>

)

}

)

}

</div>

)

:

(

<button

type="button"

disabled={productExists}

onClick={()=>{

setSelectedProduct(

product

)

setSelectedVariant(

null

)

}}

className={`

w-full

text-left

px-4

py-3

rounded-xl

border

transition

${

productExists

?

"bg-gray-900 text-gray-500 cursor-not-allowed"

:

selectedProduct?.id

===

product.id

&&

!selectedVariant

?

"bg-white text-black"

:

"border-gray-700 hover:border-gray-500"

}

`}

>

Simple Product

{

productExists

&&

" (Already Added)"

}

</button>

)

}

</div>

)

}

)

}

</div>





{/* Warehouse */}

<div className="mb-5">

<label className="block mb-2">

Warehouse

</label>

<select

value={warehouse}

onChange={(e)=>

setWarehouse(

e.target.value

)

}

className="

w-full

bg-[#1a1a1a]

border

border-gray-700

rounded-xl

p-3

outline-none

"

>

<option value="MAIN">

MAIN

</option>

<option value="DELHI">

DELHI

</option>

<option value="MUMBAI">

MUMBAI

</option>

</select>

</div>



{/* Initial Stock */}

<div className="mb-8">

<label className="block mb-2">

Initial Stock

</label>

<input

type="number"

value={stock}

onChange={(e)=>

setStock(

e.target.value

)

}

placeholder="Enter stock"

className="

w-full

bg-[#1a1a1a]

border

border-gray-700

rounded-xl

p-3

outline-none

"

/>

</div>



<div className="flex justify-end gap-3">

<button

type="button"

onClick={onClose}

className="

px-5

py-3

rounded-xl

border

border-gray-700

"

>

Cancel

</button>

<button

type="submit"

disabled={loading}

className="

bg-white

text-black

px-5

py-3

rounded-xl

font-semibold

"

>

{

loading

?

"Creating..."

:

"Create Inventory"

}

</button>

</div>


</form>

</div>

</div>

  );

}