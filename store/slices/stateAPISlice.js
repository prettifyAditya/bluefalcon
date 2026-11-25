
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const username = process.env.NEXT_PUBLIC_BASIC_AUTH_USER;
const password = process.env.NEXT_PUBLIC_BASIC_AUTH_PASS;
const apiUrl = process.env.NEXT_PUBLIC_API_URL;

const authHeader =
  username && password ? "Basic " + btoa(`${username}:${password}`) : "";

export const stateAPISlice = createApi({
  reducerPath: "stateAPI",

  baseQuery: fetchBaseQuery({
    baseUrl: `${apiUrl}/state`,
    credentials: "include",
    prepareHeaders: (headers) => {
      if (authHeader) {
        headers.set("Authorization", authHeader);
      }
      return headers;
    },
  }),

  tagTypes: ["State"],

  endpoints: (builder) => ({
    getAllStates: builder.query({
      query: (CountryID) => ({
        url: "/all-states",
        params: CountryID ? { CountryID } : undefined,
      }),
      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ StateID }) => ({
                type: "State",
                id: StateID,
              })),
              { type: "State", id: "LIST" },
            ]
          : [{ type: "State", id: "LIST" }],
    }),

    getStateById: builder.query({
      query: (StateID) => ({
        url: "/fill-state-data",
        params: { StateID },
      }),
      providesTags: (result, error, StateID) => [
        { type: "State", id: StateID },
      ],
    }),

    saveOrUpdateState: builder.mutation({
      query: (body) => ({
        url: "/save-or-update-state",
        method: "POST",
        body,
      }),
      invalidatesTags: (result, error, body) => [
        { type: "State", id: "LIST" },
        ...(body?.StateID
          ? [{ type: "State", id: body.StateID }]
          : []),
      ],
    }),

    updateStateActiveStatus: builder.mutation({
      query: ({ StateID, ActiveStatus, UpdatedBy }) => ({
        url: "/update-active-status",
        method: "PATCH",
        body: { StateID, ActiveStatus, UpdatedBy },
      }),
      invalidatesTags: (result, error, body) => [
        { type: "State", id: body.StateID },
        { type: "State", id: "LIST" },
      ],
    }),
    getCountriesWithStates: builder.query({
      query: () => "/countries-with-states",
      providesTags: [{ type: "State", id: "COUNTRIES" }],
    }),
    deleteState: builder.mutation({
      query: (StateID) => ({
        url: `/delete-state/${StateID}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, StateID) => [
        { type: "State", id: StateID },
        { type: "State", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetAllStatesQuery,
  useGetStateByIdQuery,
  useSaveOrUpdateStateMutation,
  useUpdateStateActiveStatusMutation,
  useDeleteStateMutation,
  useGetCountriesWithStatesQuery,
} = stateAPISlice;
