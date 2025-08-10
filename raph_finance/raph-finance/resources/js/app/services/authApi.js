import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/" }),
  endpoints: (builder) => ({
    // No specific endpoints defined here for now, as user fetching is handled directly in App.tsx
  }),
});

export const { } = authApi;
