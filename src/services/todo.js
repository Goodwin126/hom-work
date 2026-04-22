import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const DATA_TAG = { type: "Todos", id: "LIST" };
export const BASE_API_URL = "http://localhost:3001";
export const todoApi = createApi({
  reducerPath: "todoApi",
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_API_URL,
  }),
  endpoints: (build) => ({
    getAllTodos: build.query({
      query: () => "/todos",
      providesTags: (result = []) => [DATA_TAG],
    }),
    addTodo: build.mutation({
      query: (body) => ({
        url: "/todos",
        method: "POST",
        body,
      }),
      invalidatesTag: [DATA_TAG],
    }),
    updateTodo: build.mutation({
      query(data) {
        const { id, ...body } = data;

        return {
          url: `/todos/${id}`,
          method: "PUT",
          body,
        };
      },
      invalidatesTag: [DATA_TAG],
    }),
  }),
});

export const {
  useGetAllTodosQuery,
  useAddTodoMutation,
  useUpdateTodoMutation,
} = todoApi;
