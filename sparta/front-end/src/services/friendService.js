/**
 * Friend Service API
 * Handles all friend-related API calls
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081'
const GATEWAY_URL = import.meta.env.VITE_GATEWAY_URL || 'http://localhost:8000'

// Use gateway URL if available, otherwise use direct service URL
const BASE_URL = GATEWAY_URL.includes('8000') ? `${GATEWAY_URL}/account/friend` : `${API_BASE_URL}/account/friend`

/**
 * Get authentication token from localStorage
 */
const getToken = () => {
  return localStorage.getItem('token')
}

/**
 * Get current user ID from localStorage
 */
const getUserId = () => {
  return localStorage.getItem('userId')
}

/**
 * Make API request with authentication
 */
const apiRequest = async (endpoint, options = {}) => {
  const token = getToken()
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ 
      error: `HTTP ${response.status}: ${response.statusText}` 
    }))
    throw new Error(errorData.error || errorData.message || 'Request failed')
  }

  return response.json()
}

/**
 * Friend Service API Methods
 */
export const friendService = {
  /**
   * Add a friend or send friend request
   * @param {string} friendId - Friend's UUID
   * @returns {Promise<Object>} Response with message and friendId
   */
  addFriend: async (friendId) => {
    const userId = getUserId()
    if (!userId) {
      throw new Error('User ID not found. Please login again.')
    }
    return apiRequest(`/add?userId=${userId}&friendId=${friendId}`, {
      method: 'POST'
    })
  },

  /**
   * Get current friends list
   * @returns {Promise<Array>} Array of friend user objects
   */
  getCurrentFriends: async () => {
    const userId = getUserId()
    if (!userId) {
      throw new Error('User ID not found. Please login again.')
    }
    return apiRequest(`/current?userId=${userId}`)
  },

  /**
   * Get blocked friends list
   * @returns {Promise<Array>} Array of blocked user objects
   */
  getBlockedFriends: async () => {
    const userId = getUserId()
    if (!userId) {
      throw new Error('User ID not found. Please login again.')
    }
    return apiRequest(`/blocked?userId=${userId}`)
  },

  /**
   * Get sent friend requests (pending)
   * @returns {Promise<Array>} Array of user objects with sent requests
   */
  getSentRequests: async () => {
    const userId = getUserId()
    if (!userId) {
      throw new Error('User ID not found. Please login again.')
    }
    return apiRequest(`/sent-requests?userId=${userId}`)
  },

  /**
   * Get received friend requests (pending)
   * @returns {Promise<Array>} Array of user objects with received requests
   */
  getReceivedRequests: async () => {
    const userId = getUserId()
    if (!userId) {
      throw new Error('User ID not found. Please login again.')
    }
    return apiRequest(`/received-requests?userId=${userId}`)
  },

  /**
   * Accept a friend request
   * @param {string} friendId - Friend's UUID who sent the request
   * @returns {Promise<Object>} Response with message and friendId
   */
  acceptFriendRequest: async (friendId) => {
    const userId = getUserId()
    if (!userId) {
      throw new Error('User ID not found. Please login again.')
    }
    return apiRequest(`/accept?userId=${userId}&friendId=${friendId}`, {
      method: 'POST'
    })
  },

  /**
   * Reject a friend request
   * @param {string} friendId - Friend's UUID who sent the request
   * @returns {Promise<Object>} Response with message and friendId
   */
  rejectFriendRequest: async (friendId) => {
    const userId = getUserId()
    if (!userId) {
      throw new Error('User ID not found. Please login again.')
    }
    return apiRequest(`/reject?userId=${userId}&friendId=${friendId}`, {
      method: 'POST'
    })
  },

  /**
   * Cancel a sent friend request
   * @param {string} friendId - Friend's UUID to cancel request for
   * @returns {Promise<Object>} Response with message and friendId
   */
  cancelSentRequest: async (friendId) => {
    const userId = getUserId()
    if (!userId) {
      throw new Error('User ID not found. Please login again.')
    }
    return apiRequest(`/cancel-request?userId=${userId}&friendId=${friendId}`, {
      method: 'POST'
    })
  },

  /**
   * Block a friend
   * @param {string} friendId - Friend's UUID to block
   * @returns {Promise<Object>} Response with message and friendId
   */
  blockFriend: async (friendId) => {
    const userId = getUserId()
    if (!userId) {
      throw new Error('User ID not found. Please login again.')
    }
    return apiRequest(`/block?userId=${userId}&friendId=${friendId}`, {
      method: 'POST'
    })
  },

  /**
   * Unblock a friend
   * @param {string} friendId - User's UUID to unblock
   * @returns {Promise<Object>} Response with message and friendId
   */
  unblockFriend: async (friendId) => {
    const userId = getUserId()
    if (!userId) {
      throw new Error('User ID not found. Please login again.')
    }
    return apiRequest(`/unblock?userId=${userId}&friendId=${friendId}`, {
      method: 'POST'
    })
  },

  /**
   * Remove a friend (unfriend)
   * @param {string} friendId - Friend's UUID to remove
   * @returns {Promise<Object>} Response with message and friendId
   */
  removeFriend: async (friendId) => {
    const userId = getUserId()
    if (!userId) {
      throw new Error('User ID not found. Please login again.')
    }
    return apiRequest(`/remove?userId=${userId}&friendId=${friendId}`, {
      method: 'DELETE'
    })
  },

  /**
   * Search friends by query
   * @param {string} query - Search query (username, email, firstname, lastname)
   * @returns {Promise<Array>} Array of matching friend user objects
   */
  searchFriends: async (query) => {
    const userId = getUserId()
    if (!userId) {
      throw new Error('User ID not found. Please login again.')
    }
    if (!query || !query.trim()) {
      return []
    }
    return apiRequest(`/search?userId=${userId}&query=${encodeURIComponent(query.trim())}`)
  }
}

export default friendService

