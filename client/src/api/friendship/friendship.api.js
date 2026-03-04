import { api } from "../../lib/axios";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { sileo } from "sileo";
// ============================================
// API Functions
// ============================================

/**
 * Send a friend request to a user
 * @param {string} userId - The user ID to send friend request to
 * @returns {Promise<Object>} Friend request response
 */
export const sendFriendRequest = async ({userId}) => {
  const { data } = await api.post("friendships", { userId });
  return data;
};

/**
 * Get current user's friendships (accepted friends)
 * @param {Object} options - Pagination options
 * @param {number} options.page - Page number
 * @param {number} options.limit - Items per page
 * @returns {Promise<Object>} Friendships response with pagination
 */
export const getFriendships = async ({ page = 1, limit = 20 } = {}) => {
  const { data } = await api.get("friendships", {
    params: { page, limit },
  });
  return data;
};

/**
 * Get pending friend requests (incoming)
 * @param {Object} options - Pagination options
 * @param {number} options.page - Page number
 * @param {number} options.limit - Items per page
 * @returns {Promise<Object>} Pending requests response
 */
export const getPendingRequests = async ({ page = 1, limit = 20 } = {}) => {
  const { data } = await api.get("friendships/requests", {
    params: { page, limit },
  });
  return data;
};

/**
 * Get sent friend requests
 * @param {Object} options - Pagination options
 * @param {number} options.page - Page number
 * @param {number} options.limit - Items per page
 * @returns {Promise<Object>} Sent requests response
 */
export const getSentRequests = async ({ page = 1, limit = 20 } = {}) => {
  const { data } = await api.get("friendships/requests/sent", {
    params: { page, limit },
  });
  return data;
};

/**
 * Accept a friend request
 * @param {string} friendshipId - The friendship ID
 * @returns {Promise<Object>} Updated friendship response
 */
export const acceptRequest = async ({friendshipId}) => {
  const { data } = await api.put(`friendships/${friendshipId}/accept`);
  return data;
};

/**
 * Decline a friend request
 * @param {string} friendshipId - The friendship ID
 * @returns {Promise<Object>} Response
 */
export const declineRequest = async ({friendshipId}) => {
  const { data } = await api.put(`friendships/${friendshipId}/decline`);
  return data;
};

/**
 * Cancel a sent friend request or unfriend
 * @param {string} friendshipId - The friendship ID
 * @returns {Promise<Object>} Response
 */
export const cancelRequest = async ({friendshipId}) => {
  const { data } = await api.delete(`friendships/${friendshipId}`);
  return data;
};

/**
 * Unfriend a user (alias for cancelRequest)
 * @param {string} friendshipId - The friendship ID
 * @returns {Promise<Object>} Response
 */
export const unfriend = async (friendshipId) => {
  return cancelRequest(friendshipId);
};

/**
 * Block a user
 * @param {string} userId - The user ID to block
 * @returns {Promise<Object>} Blocked friendship response
 */
export const blockUser = async (userId) => {
  const { data } = await api.post(`friendships/block/${userId}`);
  return data;
};

/**
 * Unblock a user
 * @param {string} userId - The user ID to unblock
 * @returns {Promise<Object>} Response
 */
export const unblockUser = async (userId) => {
  const { data } = await api.delete(`friendships/blocked/${userId}`);
  return data;
};

/**
 * Get a user's friends (public)
 * @param {string} userId - The user ID
 * @param {Object} options - Pagination options
 * @param {number} options.page - Page number
 * @param {number} options.limit - Items per page
 * @returns {Promise<Object>} User's friends response
 */
export const getUserFriends = async (userId, { page = 1, limit = 20 } = {}) => {
  const { data } = await api.get(`users/${userId}/friends`, {
    params: { page, limit },
  });
  return data;
};

// ============================================
// TanStack Query Hooks
// ============================================

/**
 * Hook to get current user's friendships
 */
export const useFriendships = (options = {}) => {
  return useQuery({
    queryKey: ["friendships"],
    queryFn: () => getFriendships(options),
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * Hook to get pending friend requests (incoming)
 */
export const usePendingRequests = (options = {}) => {
  return useQuery({
    queryKey: ["friendships", "requests"],
    queryFn: () => getPendingRequests(options),
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * Hook to get sent friend requests
 */
export const useSentRequests = (options = {}) => {
  return useQuery({
    queryKey: ["friendships", "requests", "sent"],
    queryFn: () => getSentRequests(options),
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * Hook to get a user's friends (public)
 */
export const useUserFriends = (userId, options = {}) => {
  return useQuery({
    queryKey: ["user", userId, "friends"],
    queryFn: () => getUserFriends(userId, options),
    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * Hook to send a friend request
 */
export const useSendFriendRequest = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: sendFriendRequest,
    async onMutate({ username }) {
      // Cancel ongoing fetch for this user
      await queryClient.cancelQueries({
        queryKey: ["user", username],
      });

      //  Snapshot previous user
      const previousUser = queryClient.getQueryData(["user", username]);

      // 3️⃣ Optimistically update
      queryClient.setQueryData(["user", username], (old) => {
        if (!old) return old;

        return {
          ...old,
          friendshipStatus: "REQUEST_SENT",
        };
      });

      // Future TODO: Add optimistic update for friend requests list

      return { previousUser, username };
    },

    // Rollback if error
    onError(error, variables, context) {
      if (context?.previousUser) {
        queryClient.setQueryData(
          ["user", context.username],
          context.previousUser
        );
      }
      const message = error?.response?.data?.error || "Failed to send friend request";
      sileo.error({description: message });
    },

    onSuccess: (data, variables) => {
      sileo.success({description: "Friend request sent!" });
    },

    // Re-sync with server
    onSettled(data, error, variables) {
      queryClient.invalidateQueries({
        queryKey: ["user", variables.username],
      });

      // Future TODO: Add resync for friend requests list
    },
    
  });
};

/**
 * Hook to accept a friend request
 */
export const useAcceptRequest = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: acceptRequest,
    async onMutate({username}) {
      const previousUser = queryClient.getQueryData(["user", username]);

      // Optimistic update
      queryClient.setQueryData(["user", username], (old) => ({
        ...old,
        friendshipStatus: "FRIENDS"
      }));

      

      return {username, previousUser};
    },

    onError(error, variables, context) {
      queryClient.setQueryData(["user", context.username], context.previousUser);
      const message = error?.response?.data?.error || "Failed to accept friend request";
      sileo.error({description: message})
    },

    onSuccess: (data, variables) => {
      sileo.success({description: "Accept friend request successful!"})
    },

    // Re-sync with server
    onSettled(data, error, variables) {
      queryClient.invalidateQueries({
        queryKey: ["user", variables.username],
      });
      // TODO: re-sync friends query if we implement those pages later
    }
  });
};

/**
 * Hook to decline a friend request
 */
export const useDeclineRequest = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: declineRequest,
    async onMutate({username}) {
      const previousUser = queryClient.getQueryData(["user", username]);

      // Optimistic update
      queryClient.setQueryData(["user", username], (old) => ({
        ...old,
        friendshipStatus: "NONE"
      }))

      return {username, previousUser}
    },

    onError(error, variables, context) {
      queryClient.setQueryData(
        ["user", context.username],
        context.previousUser,
      );
      const message = error?.response?.data?.error || "Failed to decline friend request";
      sileo.error({description: message})
    },

    onSuccess: (data, variables) => {
      sileo.success({description: "Decline friend request succesfull"});
    },

    // Re-sync with server
    onSettled(data, error, variables) {
      queryClient.invalidateQueries({
        queryKey: ["user", variables.username],
      });

      // TODO: re-sync sent/received requests if we implement those pages later
    },

  });
};

/**
 * Hook to cancel a friend request or unfriend
 */
export const useCancelRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelRequest,
    async onMutate({username}) {
      const previousUser = queryClient.getQueryData(["user", username]);

      // Optimistic update
      queryClient.setQueryData(["user", username], (old) => ({
        ...old,
        friendshipStatus: "NONE"
      }))

      // Future: Add optimistic update for friend requests list

      return {username, previousUser};
    },

    onError(error, variables, context) {
      if (context?.previousUser) {
        queryClient.setQueryData(
          ["user", context.username],
          context.previousUser
        );
      }
      const message = error?.response?.data?.error || "Failed to cancel request";
      sileo.error({description: message});
    },

    onSuccess: (data, variables) => {
      sileo.success({description: "Cancel request succesfull"});
    },

    // Re-sync with server
    onSettled(data, error, variables) {
      queryClient.invalidateQueries({
        queryKey: ["user", variables.username],
      });

      // TODO: re-sync sent/received requests if we implement those pages later
    },
  });
};

/**
 * Hook to block a user
 */
export const useBlockUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: blockUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["friendships"] });
    },
  });
};

/**
 * Hook to unblock a user
 */
export const useUnblockUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: unblockUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["friendships"] });
    },
  });
};
