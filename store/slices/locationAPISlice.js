
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const username = process.env.NEXT_PUBLIC_BASIC_AUTH_USER;
const password = process.env.NEXT_PUBLIC_BASIC_AUTH_PASS;
const apiUrl = process.env.NEXT_PUBLIC_API_URL;

const authHeader = username && password ? "Basic " + btoa(`${username}:${password}`) : "";
export const locationAPISlice = createApi({
  reducerPath: "locationAPI",

  baseQuery: fetchBaseQuery({
    baseUrl: `${apiUrl}/location`,
    credentials: "include",

    prepareHeaders: (headers) => {
      if (authHeader) {
        headers.set("Authorization", authHeader);
      }
      return headers;
    },
  }),

  tagTypes: ["Location"],

  endpoints: (builder) => ({
    // GET ALL DROPDOWN DATA
    getAllLocationDropDown: builder.query({
      query: () => ({
        url: "/all-location-dropdown",
        method: "GET",
      }),
    }),
    // GET ALL LOCATIONS
    getAllLocations: builder.query({
      query: (params = {}) => ({
        url: "/all-locations",
        method: "GET",
        params,
      }),

      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ LocationID }) => ({
                type: "Location",
                id: LocationID,
              })),
              { type: "Location", id: "LIST" },
            ]
          : [{ type: "Location", id: "LIST" }],
    }),

    // GET LOCATION BY ID
    getLocationById: builder.query({
      query: (LocationID) => ({
        url: "/fill-location-data",
        method: "GET",
        params: { LocationID },
      }),

      providesTags: (result, error, LocationID) => [
        { type: "Location", id: LocationID },
      ],
    }),

    // ADD / UPDATE LOCATION
    saveOrUpdateLocation: builder.mutation({
      query: (payload) => ({
        url: "/save-or-update-location",
        method: "POST",
        body: payload,
      }),

      invalidatesTags: (result) =>
        result?.success
          ? [{ type: "Location", id: "LIST" }]
          : [],
    }),

    // UPDATE ACTIVE STATUS
    updateLocationActiveStatus: builder.mutation({
      query: (payload) => ({
        url: "/update-active-status",
        method: "PATCH",
        body: payload,
      }),

      invalidatesTags: (result, error, arg) => [
        { type: "Location", id: arg.LocationID },
        { type: "Location", id: "LIST" },
      ],
    }),

    // DELETE LOCATION
    deleteLocation: builder.mutation({
      query: (LocationID) => ({
        url: `/delete-location/${LocationID}`,
        method: "DELETE",
      }),

      invalidatesTags: (result, error, LocationID) => [
        { type: "Location", id: LocationID },
        { type: "Location", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetAllLocationDropDownQuery,
  useGetAllLocationsQuery,
  useGetLocationByIdQuery,
  useSaveOrUpdateLocationMutation,
  useUpdateLocationActiveStatusMutation,
  useDeleteLocationMutation,
} = locationAPISlice;
