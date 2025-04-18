import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  ApiResponse,
  ApiResponse2,
  ApiResponse3,
} from "../../types/Types";

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://rentcar-backend.vercel.app/api/",
    credentials: 'include',
    
  }),
  endpoints: (builder) => ({
    getProducts: builder.query<ApiResponse, void>({
      query: () => ({
        url: "products",
        method: "GET",
      }),
    }),
    getCars: builder.query<ApiResponse2, void>({
      query: () => ({
        url: "cars",
        method: "GET",
      }),
    }),
    getCarById: builder.query<ApiResponse2, string>({
      query: (id) => ({
        url: `cars/${id}`,
        method: "GET",
      }),
    }),
    getReviewsById: builder.query<ApiResponse3, string>({
      query: (id) => ({
        url: `reviews?carId=${id}`,
        method: "GET",
      }),
    }),
    login: builder.mutation({
      query: (userInfo) => ({
        url: "auth/signin",
        method: "POST",
        body: userInfo,
      }),
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetCarsQuery,
  useGetCarByIdQuery,
  useGetReviewsByIdQuery,
  useLoginMutation,
} = baseApi;
