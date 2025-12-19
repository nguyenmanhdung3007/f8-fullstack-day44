import baseQuery from "./baseQuery";
import { createApi } from "@reduxjs/toolkit/query/react";

export const authApi = createApi({
  reducerPath: "authentication",
  baseQuery,
  endpoints: (builder) => ({
    // lấy user's data
    me: builder.query({
      query: () => "/auth/me",
    }),

    // đăng nhập
    login: builder.mutation({
      query: (body) => ({
        url: "auth/login",
        method: "POST",
        body,
      }),
    }),

    // device
    devices: builder.query({
      query: () => "/auth/devices",
    }),

    // đăng nhập
    register: builder.mutation({
      query: (body) => ({
        url: "auth/register",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useMeQuery, useLoginMutation, useRegisterMutation, useDevicesQuery } = authApi;
