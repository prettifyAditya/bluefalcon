import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { setUser, clearAuth } from "./authReducer";

const username = process.env.NEXT_PUBLIC_BASIC_AUTH_USER;
const password = process.env.NEXT_PUBLIC_BASIC_AUTH_PASS;
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
const authHeader = typeof btoa !== "undefined" && username && password
  ? "Basic " + btoa(`${username}:${password}`)
  : "";

export const authAPISlice = createApi({
  reducerPath: "authAPISlice",
  baseQuery: fetchBaseQuery({
    baseUrl: apiUrl,
    credentials: "include",
    prepareHeaders: (headers, { endpoint, getState }) => {
      if (authHeader) {
        headers.set("Authorization", authHeader);
      }
      const token = getState()?.backendAuth?.token;
      if (token) {
        headers.set("x-auth-token", token);
      }
      if (endpoint !== "signIn") {
        headers.set("Content-Type", "application/json");
      }
      return headers;
    },
  }),
  tagTypes: ["User"],
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => ({
        url: "/auth/all-users",
        method: "GET",
      }),
      providesTags: ["User"],
    }),
    login: builder.mutation({
      query: (body) => ({
        url: "/auth/login",
        method: "POST",
        body,
      }),
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data?.success && data?.user) {
            dispatch(setUser({ user: data.user, token: data.token }));
          }
        } catch (err) {
          console.error("Login failed:", err);
        }
      },
    }),
    signIn: builder.mutation({
      query: (formData) => ({
        url: "/auth/save-or-update-user",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["User"],
    }),
    checkLogin: builder.query({
      query: () => ({
        url: "/auth/check-login",
        method: "GET",
      }),
      providesTags: ["User"],
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data?.loggedIn && data?.user) {
            dispatch(setUser({ user: data.user }));
          } else {
            dispatch(clearAuth());
          }
        } catch (err) {
          dispatch(clearAuth());
        }
      },
    }),
    logout: builder.mutation({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        dispatch(clearAuth());
        try {
          await queryFulfilled;
        } catch (err) {
          console.error("Logout API failed:", err);
        }
      },
    }),
    getUserById: builder.query({
      query: (id) => `/auth/fill-user-data?loginID=${id}`,
      providesTags: (result, error, id) => [{ type: "User", id }],
    }),
    updateUserStatus: builder.mutation({
      query: ({ UserID, ActiveStatus }) => ({
        url: `/auth/update-user-status`,
        method: "POST",
        body: { loginID: UserID, ActiveStatus },
      }),
      invalidatesTags: (result, error, { UserID }) => [
        { type: "User", id: UserID },
      ],
    }),
    updatePassword: builder.mutation({
      query: (body) => ({
        url: "/auth/update-password",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useGetUserByIdQuery,
  useGetUsersQuery,
  useUpdateUserStatusMutation,
  useSignInMutation,
  useLoginMutation,
  useCheckLoginQuery,
  useLogoutMutation,
  useUpdatePasswordMutation,
} = authAPISlice;
