import React, { useState, useMemo, useEffect } from 'react'
import friendService from '../../services/friendService'

const FriendCard = ({ user, onAccept, onDecline, onCancel, onRemoveFriend }) => {
  const getStatusBadge = () => {
    switch (user.status) {
      case 'request-incoming':
        return <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">Pending</span>
      case 'request-outgoing':
        return <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-700 rounded-full">Sent</span>
      default:
        return null
    }
  }

  // Generate avatar URL from user's name
  const getAvatarUrl = () => {
    const name = `${user.firstname || ''} ${user.lastname || ''}`.trim() || user.username || user.email
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&size=128`
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <img
            src={getAvatarUrl()}
            alt={`${user.firstname || ''} ${user.lastname || ''}`.trim() || user.username}
            className="w-16 h-16 rounded-full object-cover"
            loading="lazy"
            onError={(e) => {
              e.target.src = `https://ui-avatars.com/api/?name=User&background=random&size=128`
            }}
          />
        </div>

        {/* User Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 truncate">
                {user.firstname && user.lastname 
                  ? `${user.firstname} ${user.lastname}` 
                  : user.username || user.email}
              </h3>
              <p className="text-sm text-gray-500 truncate">@{user.username || user.email?.split('@')[0]}</p>
            </div>
            {getStatusBadge()}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            {user.status === 'request-incoming' && (
              <>
                <button
                  onClick={() => onAccept(user.id)}
                  className="px-4 py-1.5 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex-1 min-w-[100px]"
                >
                  Accept
                </button>
                <button
                  onClick={() => onDecline(user.id)}
                  className="px-4 py-1.5 text-sm font-medium bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex-1 min-w-[100px]"
                >
                  Decline
                </button>
              </>
            )}
            {user.status === 'request-outgoing' && (
              <button
                onClick={() => onCancel(user.id)}
                className="px-4 py-1.5 text-sm font-medium bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors w-full"
              >
                Cancel Request
              </button>
            )}
            {user.status === 'friend' && (
              <button
                onClick={() => onRemoveFriend(user.id)}
                className="px-4 py-1.5 text-sm font-medium bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors w-full"
              >
                Unfriend
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

const Friend = () => {
  const [friends, setFriends] = useState([])
  const [sentRequests, setSentRequests] = useState([])
  const [receivedRequests, setReceivedRequests] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('friends') // friends, requests
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchResults, setSearchResults] = useState(null) // null = not searching, [] = no results, [...] = results

  // Load friends data on component mount
  useEffect(() => {
    loadFriendsData()
  }, [])

  const loadFriendsData = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const [friendsData, sentData, receivedData] = await Promise.all([
        friendService.getCurrentFriends(),
        friendService.getSentRequests(),
        friendService.getReceivedRequests()
      ])

      // Transform API data to include status
      const friendsWithStatus = (friendsData || []).map(friend => ({
        ...friend,
        status: 'friend'
      }))

      const sentWithStatus = (sentData || []).map(request => ({
        ...request,
        status: 'request-outgoing'
      }))

      const receivedWithStatus = (receivedData || []).map(request => ({
        ...request,
        status: 'request-incoming'
      }))

      setFriends(friendsWithStatus)
      setSentRequests(sentWithStatus)
      setReceivedRequests(receivedWithStatus)
    } catch (err) {
      console.error('Error loading friends:', err)
      setError(err.message || 'Failed to load friends. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  // Handle search
  useEffect(() => {
    const searchTimeout = setTimeout(async () => {
      if (activeTab === 'friends' && searchQuery.trim()) {
        try {
          const results = await friendService.searchFriends(searchQuery)
          const resultsWithStatus = (results || []).map(friend => ({
            ...friend,
            status: 'friend'
          }))
          setSearchResults(resultsWithStatus)
        } catch (err) {
          console.error('Search error:', err)
          setSearchResults([])
        }
      } else {
        setSearchResults(null)
      }
    }, 300) // Debounce search by 300ms

    return () => clearTimeout(searchTimeout)
  }, [searchQuery, activeTab])

  // Filter users based on search and tab
  const filteredUsers = useMemo(() => {
    // If searching, use search results
    if (searchQuery.trim() && activeTab === 'friends' && searchResults !== null) {
      return searchResults
    }

    // Otherwise filter by tab
    if (activeTab === 'friends') {
      return friends
    } else if (activeTab === 'requests') {
      return [...receivedRequests, ...sentRequests]
    }

    return []
  }, [friends, sentRequests, receivedRequests, searchQuery, activeTab, searchResults])

  const friendsCount = useMemo(() => friends.length, [friends])
  const requestsCount = useMemo(() => receivedRequests.length + sentRequests.length, [receivedRequests, sentRequests])

  // Handle friend actions
  const handleAccept = async (friendId) => {
    try {
      await friendService.acceptFriendRequest(friendId)
      // Reload data to reflect changes
      await loadFriendsData()
      // Show success message (you can replace with a toast notification)
      alert('Friend request accepted!')
    } catch (err) {
      console.error('Error accepting request:', err)
      alert(err.message || 'Failed to accept friend request. Please try again.')
    }
  }

  const handleDecline = async (friendId) => {
    try {
      await friendService.rejectFriendRequest(friendId)
      // Reload data to reflect changes
      await loadFriendsData()
      alert('Friend request declined')
    } catch (err) {
      console.error('Error declining request:', err)
      alert(err.message || 'Failed to decline friend request. Please try again.')
    }
  }

  const handleCancel = async (friendId) => {
    try {
      await friendService.cancelSentRequest(friendId)
      // Reload data to reflect changes
      await loadFriendsData()
      alert('Friend request cancelled')
    } catch (err) {
      console.error('Error cancelling request:', err)
      alert(err.message || 'Failed to cancel friend request. Please try again.')
    }
  }

  const handleRemoveFriend = async (friendId) => {
    if (window.confirm('Are you sure you want to remove this friend?')) {
      try {
        await friendService.removeFriend(friendId)
        // Reload data to reflect changes
        await loadFriendsData()
        alert('Friend removed')
      } catch (err) {
        console.error('Error removing friend:', err)
        alert(err.message || 'Failed to remove friend. Please try again.')
      }
    }
  }

  // Show loading state
  if (isLoading) {
    return (
      <div className="w-full max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Friends</h1>
          <p className="text-sm text-gray-600">Manage your friends and connections</p>
        </div>
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading friends...</p>
          </div>
        </div>
      </div>
    )
  }

  // Show error state
  if (error && friends.length === 0 && sentRequests.length === 0 && receivedRequests.length === 0) {
    return (
      <div className="w-full max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Friends</h1>
          <p className="text-sm text-gray-600">Manage your friends and connections</p>
        </div>
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <div className="text-6xl mb-4">⚠️</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Error Loading Friends</h3>
          <p className="text-sm text-gray-500 mb-4">{error}</p>
          <button
            onClick={loadFriendsData}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Friends</h1>
        <p className="text-sm text-gray-600">Manage your friends and connections</p>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={activeTab === 'friends' ? "Search friends by name or username..." : "Search is only available for friends"}
            disabled={activeTab !== 'friends'}
            className={`w-full px-4 py-3 pl-11 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white ${
              activeTab !== 'friends' ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl">🔍</span>
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('')
                setSearchResults(null)
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex items-center gap-2 flex-wrap border-b border-gray-200">
        {[
          { key: 'friends', label: 'Friends', icon: '👤', count: friendsCount },
          { key: 'requests', label: 'Requests', icon: '📬', count: requestsCount }
        ].map(({ key, label, icon, count }) => (
          <button
            key={key}
            onClick={() => {
              setActiveTab(key)
              setSearchQuery('')
              setSearchResults(null)
            }}
            className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
              activeTab === key
                ? 'border-blue-600 text-blue-600 bg-blue-50'
                : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
            }`}
          >
            <span className="flex items-center gap-2">
              <span>{icon}</span>
              <span>{label}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                activeTab === key ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
              }`}>
                {count}
              </span>
            </span>
          </button>
        ))}
      </div>

      {/* Error message (non-blocking) */}
      {error && (friends.length > 0 || sentRequests.length > 0 || receivedRequests.length > 0) && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">{error}</p>
        </div>
      )}

      {/* Friends List */}
      {filteredUsers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredUsers.map((user) => (
            <FriendCard
              key={user.id}
              user={user}
              onAccept={handleAccept}
              onDecline={handleDecline}
              onCancel={handleCancel}
              onRemoveFriend={handleRemoveFriend}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <div className="text-6xl mb-4">
            {searchQuery ? '🔍' : activeTab === 'friends' ? '👤' : '📬'}
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {searchQuery ? 'No results found' : 
             activeTab === 'friends' ? 'No friends yet' :
             'No friend requests'}
          </h3>
          <p className="text-sm text-gray-500">
            {searchQuery 
              ? `No friends match "${searchQuery}"`
              : activeTab === 'friends' 
                ? 'Start adding friends to see them here'
                : 'You have no pending friend requests'}
          </p>
        </div>
      )}
    </div>
  )
}

export default Friend
