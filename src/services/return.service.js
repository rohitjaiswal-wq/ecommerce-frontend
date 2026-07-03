import api from "@/lib/axios";
import Cookies from "js-cookie";

const getHeaders = () => {

  const token =
    Cookies.get("token");

  return {
    Authorization:
      `Bearer ${token}`
  };

};

/*
  GET ALL RETURNS
*/

export const getReturnRequests =
  async () => {

    const response =
      await api.get(
        "/returns",
        {
          headers:
            getHeaders()
        }
      );

    return response.data;

};

/*
  APPROVE RETURN
*/

export const approveReturnRequest =
  async (returnId) => {

    const response =
      await api.put(
        `/returns/approve/${returnId}`,
        {},
        {
          headers:
            getHeaders()
        }
      );

    return response.data;

};

/*
  REFUND RETURN
*/

export const refundReturnRequest =
  async (returnId) => {

    const response =
      await api.put(
        `/returns/refund/${returnId}`,
        {},
        {
          headers:
            getHeaders()
        }
      );

    return response.data;

};

/*
  CHECK REFUND STATUS
*/

export const checkRefundStatus =
  async (returnId) => {

    const response =
      await api.get(

        `/returns/check-status/${returnId}`,

        {

          headers:
            getHeaders()

        }

      );

    return response.data;

};

export const rejectReturnRequest =
  async (id) => {

    const response =
      await api.put(

        `/returns/reject/${id}`,

        {},

        {

          headers:
            getHeaders()

        }

      );

    return response.data;

};

export const createReturnRequest =
  async (
    orderId,
    reason,
    note
  ) => {

    const response =
      await api.post(

        "/returns",

        {

          orderId,

          reason,

          note

        },

        {

          headers:

            getHeaders()

        }

      );

    return response.data;

  };