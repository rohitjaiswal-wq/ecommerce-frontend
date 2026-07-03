"use client"

import {

useEffect,

useState

}

from "react"

import {

getInventoryById,

adjustInventory,
getInventoryHistory

}

from "@/services/inventory.service"

export default function ManageInventoryModal({

inventoryId,

onClose,

onSuccess

}) {

const [

inventory,

setInventory

]

=

useState(null)
const [

history,

setHistory

]

=

useState([])
const [

form,

setForm

]

=

useState({

type:

"STOCK_IN",

quantity:

1,

note:

""

})

const fetchInventory =
async () => {

const response =

await getInventoryById(

inventoryId

)

setInventory(

response.inventory

)

}
const fetchHistory =
async () => {

const response =

await getInventoryHistory(

inventoryId

)

setHistory(

response.history

)

}
useEffect(() => {

const loadData =
async () => {

await fetchInventory()

}

loadData()

}, [inventoryId])


useEffect(() => {

  if (inventory) {

    fetchHistory()

  }

}, [inventory])


const handleSubmit =
async (e) => {

e.preventDefault()

await adjustInventory({

inventoryId,

type:

form.type,

quantity:

Number(

form.quantity

),

note:

form.note

})

onSuccess()

onClose()

}

if (!inventory)

return null


const available =

inventory.onHand

-

inventory.reserved

-

inventory.damaged

-

inventory.returnPending


return (

<div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

<div className="bg-[#111] w-[550px] rounded-2xl p-6 border border-gray-800">

<div className="flex items-center gap-4 mb-8">

<img

src={

inventory.product.thumbnail

}

className="w-16 h-16 rounded-xl object-cover"

/>

<div>

<h2 className="text-2xl font-bold">

{

inventory.product.title

}

</h2>

<p className="text-gray-400">

{

inventory.variant

?

inventory.variant.sku

:

"Simple Product"

}

</p>

</div>

</div>

<div className="grid grid-cols-4 gap-4 mb-8">

<div>

<p className="text-gray-400 text-sm">

On Hand

</p>

<p className="text-xl font-bold">

{

inventory.onHand

}

</p>

</div>

<div>

<p className="text-gray-400 text-sm">

Reserved

</p>

<p className="text-xl font-bold">

{

inventory.reserved

}

</p>

</div>

<div>

<p className="text-gray-400 text-sm">

Available

</p>

<p className="text-xl font-bold text-green-400">

{

available

}

</p>

</div>

<div>

<p className="text-gray-400 text-sm">

Damaged

</p>

<p className="text-xl font-bold text-red-400">

{

inventory.damaged

}

</p>

</div>

</div>

<div className="mt-8">

<h3 className="text-xl font-bold mb-5">

Recent Activity

</h3>

<div className="space-y-4">

{

history.length === 0

?

(

<p className="text-gray-500">

No transactions found

</p>

)

:

(

history.map(

(item)=>(

<div

key={item.id}

className="

flex

justify-between

items-center

border-b

border-gray-800

pb-4

"

>

<div>

<p className="font-semibold">

{

item.type

}

</p>

<p className="text-gray-500 text-sm">

{

new Date(

item.createdAt

)

.toLocaleString()

}

</p>

</div>


<div>

<span

className={`

font-semibold

${

item.type ===

"STOCK_IN"

?

"text-green-400"

:

item.type ===

"DAMAGED"

?

"text-yellow-400"

:

"text-red-400"

}

`}

>

{

item.type ===

"STOCK_IN"

?

"+"

:

"-"

}

{

item.quantity

}

</span>

</div>

</div>

)

)

)

}

</div>

</div>

<form

onSubmit={

handleSubmit

}

className="space-y-5"

>

<div>

<label className="block mb-2">

Action

</label>

<select

value={

form.type

}

onChange={(e)=>

setForm({

...form,

type:

e.target.value

})

}

className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl px-4 py-3"

>

<option value="STOCK_IN">

STOCK IN

</option>

<option value="STOCK_OUT">

STOCK OUT

</option>

<option value="DAMAGED">

DAMAGED

</option>

</select>

</div>


<div>

<label className="block mb-2">

Quantity

</label>

<input

type="number"

value={

form.quantity

}

onChange={(e)=>

setForm({

...form,

quantity:

e.target.value

})

}

className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl px-4 py-3"

/>

</div>


<div>

<label className="block mb-2">

Note

</label>

<textarea

value={

form.note

}

onChange={(e)=>

setForm({

...form,

note:

e.target.value

})

}

className="w-full bg-[#1a1a1a] border border-gray-700 rounded-xl px-4 py-3"

/>

</div>


<div className="flex justify-end gap-3">

<button

type="button"

onClick={onClose}

className="px-5 py-3 border border-gray-700 rounded-xl"

>

Cancel

</button>

<button

type="submit"

className="bg-white text-black px-5 py-3 rounded-xl font-semibold"

>

Update

</button>

</div>

</form>

</div>

</div>

)

}