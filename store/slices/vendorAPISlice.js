import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const username = process.env.NEXT_PUBLIC_BASIC_AUTH_USER;
const password = process.env.NEXT_PUBLIC_BASIC_AUTH_PASS;
const apiUrl = process.env.NEXT_PUBLIC_API_URL;

const authHeader =
  username && password ? "Basic " + btoa(`${username}:${password}`) : "";

export const vendorAPISlice = createApi({
  reducerPath: "vendorAPI",

  baseQuery: fetchBaseQuery({
    baseUrl: `${apiUrl}/vendor`,
    credentials: "include",

    prepareHeaders: (headers) => {
      if (authHeader) {
        headers.set("Authorization", authHeader);
      }

      return headers;
    },
  }),

  tagTypes: ["Vendor"],

  endpoints: (builder) => ({
    getVendors: builder.query({
      query: () => "/all-vendors",

      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ VendorID }) => ({
                type: "Vendor",
                id: VendorID,
              })),
              { type: "Vendor", id: "LIST" },
            ]
          : [{ type: "Vendor", id: "LIST" }],
    }),

    getVendorById: builder.query({
      query: (id) => `/fill-vendor-data?VendorID=${id}`,

      providesTags: (result, error, id) => [{ type: "Vendor", id }],
    }),

    saveOrUpdateVendor: builder.mutation({
      query: (formData) => ({
        url: "/save-or-update-vendor",
        method: "POST",
        body: formData,
      }),

      invalidatesTags: (result, error, arg) => [
        { type: "Vendor", id: "LIST" },
        ...(arg?.VendorID ? [{ type: "Vendor", id: arg.VendorID }] : []),
      ],
    }),

    deleteVendor: builder.mutation({
      query: (VendorID) => ({
        url: `/delete-vendor/${VendorID}`,
        method: "DELETE",
      }),

      invalidatesTags: (result, error, VendorID) => [
        { type: "Vendor", id: VendorID },
        { type: "Vendor", id: "LIST" },
      ],
    }),

    updateVendorActiveStatus: builder.mutation({
      query: ({ VendorID, ActiveStatus, UpdatedBy }) => ({
        url: "/update-active-status",
        method: "PATCH",
        body: {
          VendorID,
          ActiveStatus,
          UpdatedBy,
        },
      }),

      invalidatesTags: (result, error, { VendorID }) => [
        { type: "Vendor", id: VendorID },
        { type: "Vendor", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetVendorsQuery,
  useGetVendorByIdQuery,
  useSaveOrUpdateVendorMutation,
  useDeleteVendorMutation,
  useUpdateVendorActiveStatusMutation,
} = vendorAPISlice;
