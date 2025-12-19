import baseQuery from "./baseQuery";
import { createApi } from "@reduxjs/toolkit/query/react";

export const propKeyApi = createApi({
  reducerPath: "jsonplaceholderApi",
  baseQuery,
  endpoints: (builder) => ({
    // todos
    getTodos: builder.query({
      query: () => "/todos?_limit=10",
    }),

    // posts
    getPosts: builder.query({
      query: () => "/posts?_limit=10",
    }),
  }),
});

export const { useGetTodosQuery, useGetPostsQuery } = propKeyApi;
