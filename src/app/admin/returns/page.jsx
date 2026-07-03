"use client";

import { useEffect, useState } from "react";

import {

  getReturnRequests,

  approveReturnRequest,

  refundReturnRequest,
  checkRefundStatus,
  rejectReturnRequest

} from "@/services/return.service";

export default function ReturnsPage() {

  const [

    returns,

    setReturns

  ] = useState([]);

  const [

    loading,

    setLoading

  ] = useState(true);

const fetchReturns =
  async () => {

    try {

      setLoading(true);

      const response =
        await getReturnRequests();

      let requests =
        response.requests || [];

      /*
        CHECK ONLY
        REFUND_PENDING
      */

      for (const request of requests) {

        if (

          request.status ===
          "REFUND_PENDING"

        ) {

          await checkRefundStatus(

            request.id

          );

        }

      }

      /*
        FETCH AGAIN
        AFTER STATUS UPDATE
      */

      const updatedResponse =
        await getReturnRequests();

      setReturns(

        updatedResponse.requests || []

      );

    }

    catch (error) {

      console.log(error);

    }

    finally {

      setLoading(false);

    }

};

  useEffect(() => {

    fetchReturns();

  }, []);

  const handleApprove =
    async (id) => {

      try {

        await approveReturnRequest(id);

        fetchReturns();

      }

      catch (error) {

        alert(

          error.response?.data?.message ||

          "Something went wrong"

        );

      }

    };

    const handleReject =
  async (id) => {

    try {

      await rejectReturnRequest(id);

      fetchReturns();

    }

    catch (error) {

      console.log(error);

    }

};

  const handleRefund =
    async (id) => {

      try {

        await refundReturnRequest(id);

        fetchReturns();

      }

      catch (error) {

        alert(

          error.response?.data?.message ||

          "Something went wrong"

        );

      }

    };

  if (loading) {

    return (

      <div className="text-white p-8">

        Loading...

      </div>

    );

  }

  return (

<div className="p-8 text-white">

<h1 className="text-3xl font-bold mb-8">

Return Requests

</h1>

<div className="bg-[#111] rounded-xl overflow-hidden border border-gray-800">

<table className="w-full">

<thead className="bg-[#1a1a1a]">

<tr>

<th className="text-left p-4">

Return ID

</th>

<th className="text-left p-4">

Order

</th>

<th className="text-left p-4">

Customer

</th>

<th className="text-left p-4">

Reason

</th>

<th className="text-left p-4">

Status

</th>

<th className="text-left p-4">

Action

</th>

</tr>

</thead>

<tbody>

{

returns.map(

(item) => (

<tr

key={item.id}

className="border-t border-gray-800"

>

<td className="p-4">

{item.id}

</td>

<td className="p-4">

{item.order.id}

</td>

<td className="p-4">

{item.order.user.name}

</td>

<td className="p-4">

{item.reason}

</td>

<td className="p-4">

<span
  className={`px-3 py-1 rounded-full text-sm

  ${
    item.status === "REQUESTED"
      ? "bg-yellow-600"

      : item.status === "APPROVED"
      ? "bg-blue-600"

      : item.status === "REFUND_PENDING"
      ? "bg-orange-600"

      : item.status === "REFUNDED"
      ? "bg-green-600"

      : item.status === "REJECTED"
      ? "bg-red-600"

      : "bg-gray-600"
  }
`}
>

  {item.status === "REFUND_PENDING"

    ? "REFUND PROCESSING"

    : item.status}

</span>

</td>

<td className="p-4">

  {/* REQUESTED */}

  {

    item.status === "REQUESTED" && (

      <div className="flex gap-2">

        <button

          onClick={() =>

            handleApprove(item.id)

          }

          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"

        >

          Approve

        </button>

        <button

          onClick={() =>

            handleReject(item.id)

          }

          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"

        >

          Reject

        </button>

      </div>

    )

  }

  {/* APPROVED */}

  {

    item.status === "APPROVED" && (

      <button

        onClick={() =>

          handleRefund(item.id)

        }

        className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"

      >

        Refund

      </button>

    )

  }

  {/* REFUND_PENDING */}

  {

    item.status === "REFUND_PENDING" && (

      <span className="text-orange-400 font-semibold">

        Refund Processing...

      </span>

    )

  }

  {/* REFUNDED */}

  {

    item.status === "REFUNDED" && (

      <span className="text-green-400 font-semibold">

        Refunded

      </span>

    )

  }

  {/* REJECTED */}

  {

    item.status === "REJECTED" && (

      <span className="text-red-400 font-semibold">

        Rejected

      </span>

    )

  }

</td>

</tr>

)

)

}

</tbody>

</table>

</div>

</div>

  );

}