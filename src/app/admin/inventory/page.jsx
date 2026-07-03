"use client";

import { useEffect, useState } from "react";
import { getInventories , deleteInventory } from "@/services/inventory.service";
import ManageInventoryModal from "./ManageInventoryModal";
import AddStockModal from "./AddStockModal"
export default function InventoryPage() {

  const [inventories, setInventories] = useState([]);
  const [search, setSearch] = useState("");
  const [openAddStock, setOpenAddStock] = useState(false)
  
  const [

    selectedInventory,

    setSelectedInventory

  ]

    =

    useState(null)

  const [

    open,

    setOpen

  ]

    =

    useState(false)
  const fetchInventories = async () => {

    const response = await getInventories();

    setInventories(
      response.inventories
    );
  };
const handleDeleteInventory =
  async (inventoryId) => {

    const confirmed =
      window.confirm(
        "Are you sure you want to delete this inventory?"
      );

    if (!confirmed) {
      return;
    }

    try {

      await deleteInventory(
        inventoryId
      );

      alert(
        "Inventory deleted successfully"
      );

      fetchInventories();

    } catch (error) {

      alert(

        error.response?.data?.message ||

        "Failed to delete inventory"

      );

    }

};
  useEffect(() => {

    fetchInventories();

  }, []);

  const filteredInventories =
    inventories.filter((item) =>

      item.product.title
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )

    );

  return (

    <div className="p-6">

      <h1 className="text-3xl font-bold mb-8">

        Inventory

      </h1>

      {/* Stats Cards */}

      <div className="grid md:grid-cols-4 gap-5 mb-8">

        {/* Total */}

        <div className="bg-[#111] rounded-2xl p-5 border border-gray-800">

          <p className="text-gray-400 text-sm">

            Total SKUs

          </p>

          <h2 className="text-3xl font-bold mt-2">

            {inventories.length}

          </h2>

        </div>

        {/* On Hand */}

        <div className="bg-[#111] rounded-2xl p-5 border border-gray-800">

          <p className="text-gray-400 text-sm">

            On Hand

          </p>

          <h2 className="text-3xl font-bold mt-2">

            {

              inventories.reduce(

                (total, item) =>

                  total +

                  item.onHand,

                0

              )

            }

          </h2>

        </div>

        {/* Reserved */}

        <div className="bg-[#111] rounded-2xl p-5 border border-gray-800">

          <p className="text-gray-400 text-sm">

            Reserved

          </p>

          <h2 className="text-3xl font-bold mt-2">

            {

              inventories.reduce(

                (total, item) =>

                  total +

                  item.reserved,

                0

              )

            }

          </h2>

        </div>

        {/* Low Stock */}

        <div className="bg-[#111] rounded-2xl p-5 border border-gray-800">

          <p className="text-gray-400 text-sm">

            Low Stock

          </p>

          <h2 className="text-3xl font-bold mt-2 text-red-400">

            {

              inventories.filter(

                (item) =>

                  (

                    item.onHand -

                    item.reserved

                  ) <= 10

              ).length

            }

          </h2>

        </div>

      </div>

      {/* Search */}

      <div className="mb-8 flex items-center justify-between">

        <input

          type="text"

          placeholder="Search product..."

          value={search}

          onChange={(e) =>

            setSearch(

              e.target.value

            )

          }

          className="

            w-96

            bg-[#111]

            border

            border-gray-800

            rounded-xl

            px-4

            py-3

            outline-none

            focus:border-gray-700

          "

        />

<button

onClick={() => {

setSelectedInventory(

filteredInventories[0]

)

setOpenAddStock(true)

}}

className="

bg-white

text-black

px-5

py-3

rounded-xl

font-semibold

"

>

Add Stock

</button>

      </div>

      {/* Table */}

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b border-gray-800">

              <th className="text-left py-4">

                Product

              </th>

              <th className="text-left">

                SKU

              </th>

              <th>

                Warehouse

              </th>

              <th>

                On Hand

              </th>

              <th>

                Reserved

              </th>

              <th>

                Available

              </th>

              <th>

                Damaged

              </th>
              <th>Actions</th>

            </tr>

          </thead>

          <tbody>

            {

              filteredInventories.length === 0

                ?

                (

                  <tr>

                    <td

                      colSpan="7"

                      className="

                      text-center

                      py-20

                      text-gray-500

                    "

                    >

                      No Inventory Found

                    </td>

                  </tr>

                )

                :

                (

                  filteredInventories.map((item) => {

                    const available =

                      item.onHand -

                      item.reserved -

                      item.damaged -

                      item.returnPending;

                    return (

                      <tr

                        key={item.id}

                        className="border-b border-gray-900"

                      >

                        <td className="py-5">

                          <div className="flex items-center gap-3">

                            <img

                              src={

                                item.product.thumbnail

                              }

                              alt={

                                item.product.title

                              }

                              className="

                              w-14

                              h-14

                              rounded-lg

                              object-cover

                            "

                            />

                            <div>

                              <p className="font-semibold">

                                {

                                  item.product.title

                                }

                              </p>

                            </div>

                          </div>

                        </td>

                        <td>

                          {

                            item.variant

                              ?

                              item.variant.sku

                              :

                              "N/A"

                          }

                        </td>

                        <td>

                          {

                            item.warehouse

                          }

                        </td>

                        <td>

                          {

                            item.onHand

                          }

                        </td>

                        <td>

                          {

                            item.reserved

                          }

                        </td>

                        <td>

                          <span

                            className={`

                            px-3

                            py-1

                            rounded-full

                            text-sm

                            font-medium

                            ${available <= 10

                                ?

                                "bg-red-500/15 text-red-400"

                                :

                                "bg-green-500/15 text-green-400"

                              }

                          `}

                          >

                            {

                              available

                            }

                            {

                              available <= 10

                              &&

                              " Low"

                            }

                          </span>

                        </td>

                        <td>

                          {

                            item.damaged

                          }

                        </td>

                      <td>

<div className="flex gap-2">

<button

onClick={() => {

setSelectedInventory(
  item.id
)

setOpen(true)

}}

className="
bg-white
text-black
px-4
py-2
rounded-lg
text-sm
font-semibold
"

>

Manage

</button>

<button

onClick={() =>

handleDeleteInventory(
  item.id
)

}

className="
bg-red-500
text-white
px-4
py-2
rounded-lg
text-sm
font-semibold
"

>

Delete

</button>

</div>

</td>
                      </tr>

                    );

                  })

                )

            }

          </tbody>

        </table>

      </div>
      {

        open && (

          <ManageInventoryModal

            inventoryId={

              selectedInventory

            }

            onClose={() => {

              setOpen(false)

            }}

            onSuccess={() => {

              fetchInventories()

              setOpen(false)

            }}

          />

        )

      }
     {

openAddStock

&&

selectedInventory

&&

(

<AddStockModal

inventory={

selectedInventory

}

onClose={() =>

setOpenAddStock(

false

)

}

onSuccess={() => {

fetchInventories()

}}

 />

)

}
    </div>

  );

}
