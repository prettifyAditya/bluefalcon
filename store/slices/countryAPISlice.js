
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const username = process.env.NEXT_PUBLIC_BASIC_AUTH_USER;
const password = process.env.NEXT_PUBLIC_BASIC_AUTH_PASS;
const apiUrl = process.env.NEXT_PUBLIC_API_URL;

const authHeader =
  username && password ? "Basic " + btoa(`${username}:${password}`) : "";

export const countryAPISlice = createApi({
  reducerPath: "countryAPI",

  baseQuery: fetchBaseQuery({
    baseUrl: `${apiUrl}/country`,
    credentials: "include",

    prepareHeaders: (headers) => {
      if (authHeader) {
        headers.set("Authorization", authHeader);
      }

      return headers;
    },
  }),

  tagTypes: ["Country"],

  endpoints: (builder) => ({
    // Get All Countries
    getCountries: builder.query({
      query: () => `/all-countrys`,

      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ CountryID }) => ({
                type: "Country",
                id: CountryID,
              })),
              { type: "Country", id: "LIST" },
            ]
          : [{ type: "Country", id: "LIST" }],
    }),

    // Get Country By ID
    getCountryById: builder.query({
      query: (id) => `/fill-country-data?CountryID=${id}`,

      providesTags: (result, error, id) => [
        { type: "Country", id },
      ],
    }),

    // Create Or Update Country
    saveOrUpdateCountry: builder.mutation({
      query: (formData) => ({
        url: `/save-or-update-country`,
        method: "POST",
        body: formData,
      }),

      invalidatesTags: (result, error, arg) => [
        { type: "Country", id: "LIST" },
        ...(arg?.CountryID
          ? [{ type: "Country", id: arg.CountryID }]
          : []),
      ],
    }),

    // Delete Country
    deleteCountry: builder.mutation({
      query: (CountryID) => ({
        url: `/delete-country/${CountryID}`,
        method: "DELETE",
      }),

      invalidatesTags: (result, error, CountryID) => [
        { type: "Country", id: CountryID },
        { type: "Country", id: "LIST" },
      ],
    }),
    updateCountryActiveStatus: builder.mutation({
      query: ({ CountryID, ActiveStatus, UpdatedBy }) => ({
        url: "/update-active-status",
        method: "PATCH",
        body: {
          CountryID,
          ActiveStatus,
          UpdatedBy,
        },
      }),
      invalidatesTags: (result, error, { CountryID }) => [
        { type: "Country", id: CountryID },
        { type: "Country", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetCountriesQuery,
  useGetCountryByIdQuery,
  useSaveOrUpdateCountryMutation,
  useDeleteCountryMutation,
  useUpdateCountryActiveStatusMutation,
} = countryAPISlice;
