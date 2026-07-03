"use client";

function formatDate(date) {

  if (!date) return null;

  return new Date(date).toLocaleString("en-IN", {

    day: "2-digit",

    month: "short",

    year: "numeric",

    hour: "2-digit",

    minute: "2-digit"

  });

}

function Step({

  completed,

  title,

  date,

  last

}) {

  return (

    <div className="flex gap-4">

      <div className="flex flex-col items-center">

        <div
          className={`w-4 h-4 rounded-full ${
            completed
              ? "bg-green-500"
              : "bg-gray-600"
          }`}
        />

        {!last && (

          <div
            className={`w-[2px] flex-1 mt-1 ${
              completed
                ? "bg-green-500"
                : "bg-gray-700"
            }`}
          />

        )}

      </div>

      <div className="pb-8">

        <h4
          className={`font-semibold ${
            completed
              ? "text-white"
              : "text-gray-500"
          }`}
        >

          {title}

        </h4>

        <p className="text-sm text-gray-400 mt-1">

          {date || "Waiting..."}

        </p>

      </div>

    </div>

  );

}

export default function ReturnTimeline({

  order,

  request

}) {

  return (

    <div className="bg-[#111] rounded-2xl border border-gray-800 p-6 mt-6">

      <h2 className="text-xl font-bold text-white mb-6">

        Return & Refund Timeline

      </h2>

      <Step

        completed={true}

        title="Return Requested"

        date={formatDate(request.createdAt)}

      />

      <Step

        completed={!!request.approvedAt}

        title="Return Approved"

        date={formatDate(request.approvedAt)}

      />

      <Step

        completed={!!request.refundInitiatedAt}

        title="Refund Processing"

        date={formatDate(request.refundInitiatedAt)}

      />

      <Step

        completed={!!request.refundedAt}

        title="Refund Completed"

        date={formatDate(request.refundedAt)}

        last

      />

      {request.refundedAt && (

        <div className="mt-4 border-t border-gray-800 pt-4 space-y-2">

          <div className="flex justify-between">

            <span className="text-gray-400">

              Refund Amount

            </span>

            <span className="text-green-400 font-semibold">

              ₹{order.refundAmount?.toLocaleString()}

            </span>

          </div>

          <div className="flex justify-between">

            <span className="text-gray-400">

              Refund ID

            </span>

            <span className="text-white text-xs font-mono">

              {order.refundId}

            </span>

          </div>

        </div>

      )}

    </div>

  );

}