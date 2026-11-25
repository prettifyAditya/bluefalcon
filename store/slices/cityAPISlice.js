
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const username = process.env.NEXT_PUBLIC_BASIC_AUTH_USER;
const password = process.env.NEXT_PUBLIC_BASIC_AUTH_PASS;
const apiUrl = process.env.NEXT_PUBLIC_API_URL;

const authHeader =
  username && password ? "Basic " + btoa(`${username}:${password}`) : "";

export const cityAPISlice = createApi({
  reducerPath: "cityAPI",

  baseQuery: fetchBaseQuery({
    baseUrl: `${apiUrl}/city`,
    credentials: "include",

    prepareHeaders: (headers) => {
      if (authHeader) {
        headers.set("Authorization", authHeader);
      }
      return headers;
    },
  }),

  tagTypes: ["City", "CityCountry", "CityState"],

  endpoints: (builder) => ({
    getAllCities: builder.query({
      query: (params = {}) => ({
        url: "/all-cities",
        params: {
          ...(params.CountryID ? { CountryID: params.CountryID } : {}),
          ...(params.StateID ? { StateID: params.StateID } : {}),
        },
      }),

      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ CityID }) => ({
                type: "City",
                id: CityID,
              })),
              { type: "City", id: "LIST" },
            ]
          : [{ type: "City", id: "LIST" }],
    }),

    getCityById: builder.query({
      query: (id) => ({
        url: "/fill-city-data",
        params: { CityID: id },
      }),

      providesTags: (result, error, id) => [{ type: "City", id }],
    }),

    saveOrUpdateCity: builder.mutation({
      query: (body) => ({
        url: "/save-or-update-city",
        method: "POST",
        body,
      }),

      invalidatesTags: [
        { type: "City", id: "LIST" },
        { type: "CityCountry", id: "LIST" },
        { type: "CityState", id: "LIST" },
      ],
    }),

    updateCityActiveStatus: builder.mutation({
      query: (body) => ({
        url: "/update-city-status",
        method: "PATCH",
        body,
      }),

      invalidatesTags: [
        { type: "City", id: "LIST" },
        { type: "CityCountry", id: "LIST" },
        { type: "CityState", id: "LIST" },
      ],
    }),

    deleteCity: builder.mutation({
      query: (id) => ({
        url: `/delete-city/${id}`,
        method: "DELETE",
      }),

      invalidatesTags: (result, error, id) => [
        { type: "City", id },
        { type: "City", id: "LIST" },
        { type: "CityCountry", id: "LIST" },
        { type: "CityState", id: "LIST" },
      ],
    }),

    getCountriesWithCities: builder.query({
      query: () => "/countries-with-cities",
      providesTags: [{ type: "CityCountry", id: "LIST" }],
    }),

    getStatesWithCities: builder.query({
      query: (CountryID) => ({
        url: "/states-with-cities",
        params: CountryID ? { CountryID } : {},
      }),

      providesTags: [{ type: "CityState", id: "LIST" }],
    }),

    getStatesByCountry: builder.query({
      query: (CountryID) => ({
        url: "/states-by-country",
        params: { CountryID },
      }),

      providesTags: (result, error, CountryID) => [
        { type: "CityState", id: CountryID },
      ],
    }),
  }),
});

export const {
  useGetAllCitiesQuery,
  useGetCityByIdQuery,
  useSaveOrUpdateCityMutation,
  useUpdateCityActiveStatusMutation,
  useDeleteCityMutation,
  useGetCountriesWithCitiesQuery,
  useGetStatesWithCitiesQuery,
  useGetStatesByCountryQuery,
} = cityAPISlice;
