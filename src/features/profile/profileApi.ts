// src/features/profile/profileApi.ts
import { casinoApi } from "../../services/api/casinoApi";
import type { UserProfile } from "../../types/profile";

export const profileApi = casinoApi.injectEndpoints({
  endpoints: (builder) => ({
    getUserProfile: builder.query<UserProfile, void>({
      query: () => "/profile",
      providesTags: ["Profile"],
    }),

    updateUserProfile: builder.mutation<UserProfile, Partial<UserProfile>>({
      query: (body) => ({
        url: "/profile",
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Profile"],
    }),
  }),
  overrideExisting: false,
});

export const { useGetUserProfileQuery, useUpdateUserProfileMutation } =
  profileApi;
