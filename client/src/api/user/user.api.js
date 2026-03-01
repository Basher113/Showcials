import { useQuery } from "@tanstack/react-query";
import { api } from "../../lib/axios";

/**
 * Fetch user by username
 * @param {string} username - Username to fetch
 * @returns {Promise<Object>} User data response
 */
const fetchUserByUsername = async (username) => {
  const { data } = await api.get(`users/${username}`);
  return data;
};

/**
 * Custom hook to fetch user by username using TanStack Query
 * @param {string} username - Username to fetch
 * @returns {Object} Query result with user data
 */
export const useUserByUsername = (username) => {
  return useQuery({
    queryKey: ["user", username],
    queryFn: () => fetchUserByUsername(username),
    enabled: !!username,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
};

/**
 * Fetch current authenticated user
 * @returns {Promise<Object>} Current user data response
 */
export const fetchCurrentUser = async () => {
  const { data } = await api.get("users/me");
  return data;
};

/**
 * Custom hook to fetch current authenticated user using TanStack Query
 * @returns {Object} Query result with current user data
 */
export const useCurrentUser = () => {
  return useQuery({
    queryKey: ["user", "me"],
    queryFn: fetchCurrentUser,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    retry: false, // Don't retry on 401 errors
  });
};
