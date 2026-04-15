import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const articleApi = createApi({
  reducerPath: 'articleApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:1337/api/' }),
  endpoints: (builder) => ({
    getArticles: builder.query<any, void>({
      query: () => 'articles?populate=*',
    }),
  }),
});

export const { useGetArticlesQuery } = articleApi;