import React, { useState, useMemo } from 'react'

// Generate dummy notifications
const generateDummyNotifications = () => {
  const notificationTypes = ['video', 'request']
  const channels = [
    'Tech Channel', 'Gaming Hub', 'Music Vibes', 'Cooking Master', 
    'Travel Diaries', 'Fitness Zone', 'Comedy Central', 'Education Plus',
    'Art Studio', 'Sports Network', 'News Today', 'Science Lab'
  ]
  
  const users = [
    'John Doe', 'Sarah Smith', 'Mike Johnson', 'Emily Davis',
    'David Wilson', 'Lisa Anderson', 'Chris Brown', 'Amy Taylor',
    'James Miller', 'Emma Garcia', 'Robert Martinez', 'Olivia Lee'
  ]

  const videoTitles = [
    'Amazing Tutorial: Learn React in 10 Minutes',
    'Top 10 Tips for Better Performance',
    'Ultimate Guide to Modern Web Development',
    'Building Beautiful UIs with Tailwind CSS',
    'Mastering JavaScript: Advanced Concepts'
  ]

  const notifications = []
  const now = new Date()

  // Generate 30 notifications
  for (let i = 0; i < 30; i++) {
    const type = notificationTypes[Math.floor(Math.random() * notificationTypes.length)]
    const timestamp = new Date(now.getTime() - Math.random() * 7 * 24 * 60 * 60 * 1000) // Last 7 days
    const isRead = Math.random() > 0.4 // 60% unread
    
    let notification = {
      id: `notif-${i + 1}`,
      type,
      timestamp,
      isRead,
      readAt: isRead ? new Date(timestamp.getTime() + Math.random() * 60 * 60 * 1000) : null
    }

    switch (type) {
      case 'video':
        notification = {
          ...notification,
          title: 'New Video Uploaded',
          message: `${channels[Math.floor(Math.random() * channels.length)]} uploaded a new video`,
          videoTitle: videoTitles[Math.floor(Math.random() * videoTitles.length)],
          channelAvatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(channels[Math.floor(Math.random() * channels.length)])}&background=random&size=128`,
          thumbnail: `https://picsum.photos/seed/video-${i}/200/120`,
          icon: '📹',
          color: 'blue'
        }
        break
      case 'request':
        const requestType = Math.random() > 0.5 ? 'friend' : 'collaboration'
        notification = {
          ...notification,
          title: requestType === 'friend' ? 'Friend Request' : 'Collaboration Request',
          message: `${users[Math.floor(Math.random() * users.length)]} sent you a ${requestType} request`,
          userName: users[Math.floor(Math.random() * users.length)],
          userAvatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(users[Math.floor(Math.random() * users.length)])}&background=random&size=128`,
          requestType,
          icon: requestType === 'friend' ? '👤' : '🤝',
          color: requestType === 'friend' ? 'green' : 'purple'
        }
        break
    }

    notifications.push(notification)
  }

  // Sort by timestamp (latest first)
  return notifications.sort((a, b) => b.timestamp - a.timestamp)
}

const NotificationCard = ({ notification, onMarkAsRead, onDelete, onAction }) => {
  const formatTimeAgo = (timestamp) => {
    const now = new Date()
    const diff = now - timestamp
    const seconds = Math.floor(diff / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)

    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`
    return 'Just now'
  }

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-50 border-blue-200 hover:bg-blue-100',
      green: 'bg-green-50 border-green-200 hover:bg-green-100',
      purple: 'bg-purple-50 border-purple-200 hover:bg-purple-100'
    }
    return colors[color] || 'bg-gray-50 border-gray-200 hover:bg-gray-100'
  }

  const getIconBgClasses = (color) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600'
    }
    return colors[color] || 'bg-gray-100 text-gray-600'
  }

  return (
    <div
      className={`relative border rounded-lg p-4 transition-all duration-200 cursor-pointer ${
        notification.isRead 
          ? getColorClasses(notification.color) 
          : `${getColorClasses(notification.color)} border-l-4 border-l-${notification.color}-500`
      }`}
      onClick={() => !notification.isRead && onMarkAsRead(notification.id)}
    >
      {/* Unread indicator */}
      {!notification.isRead && (
        <div className="absolute top-4 right-4 w-2.5 h-2.5 bg-blue-600 rounded-full"></div>
      )}

      <div className="flex gap-4">
        {/* Icon */}
        <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-xl ${getIconBgClasses(notification.color)}`}>
          {notification.icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <h3 className={`font-semibold text-sm ${notification.isRead ? 'text-gray-700' : 'text-gray-900'}`}>
                {notification.title}
              </h3>
              <p className="text-xs text-gray-600 mt-1">{notification.message}</p>
              
              {/* Video specific content */}
              {notification.type === 'video' && (
                <div className="mt-3 flex gap-3 items-center">
                  <img
                    src={notification.thumbnail}
                    alt={notification.videoTitle}
                    className="w-20 h-12 rounded object-cover"
                    loading="lazy"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-800 line-clamp-2">
                      {notification.videoTitle}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <img
                        src={notification.channelAvatar}
                        alt="Channel"
                        className="w-5 h-5 rounded-full"
                        loading="lazy"
                      />
                      <p className="text-xs text-gray-500 truncate">
                        {notification.message.split(' uploaded')[0]}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Request specific content */}
              {notification.type === 'request' && (
                <div className="mt-3 flex items-center gap-3">
                  <img
                    src={notification.userAvatar}
                    alt={notification.userName}
                    className="w-10 h-10 rounded-full"
                    loading="lazy"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">{notification.userName}</p>
                    <p className="text-xs text-gray-500">
                      {notification.requestType === 'friend' ? 'Wants to be your friend' : 'Wants to collaborate'}
                    </p>
                  </div>
                </div>
              )}

              <p className="text-xs text-gray-400 mt-2">{formatTimeAgo(notification.timestamp)}</p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 mt-3">
            {notification.type === 'request' && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onAction(notification.id, 'accept')
                  }}
                  className="px-3 py-1.5 text-xs font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Accept
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onAction(notification.id, 'decline')
                  }}
                  className="px-3 py-1.5 text-xs font-medium bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Decline
                </button>
              </>
            )}
            {notification.type === 'video' && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onAction(notification.id, 'watch')
                }}
                className="px-3 py-1.5 text-xs font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Watch Now
              </button>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation()
                onDelete(notification.id)
              }}
              className="ml-auto px-3 py-1.5 text-xs font-medium text-gray-500 hover:text-red-600 transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

const Notification = () => {
  const [notifications, setNotifications] = useState(() => generateDummyNotifications())
  const [filter, setFilter] = useState('all') // all, video, request
  const [showOnlyUnread, setShowOnlyUnread] = useState(false)

  // Filter notifications
  const filteredNotifications = useMemo(() => {
    let filtered = notifications

    if (filter !== 'all') {
      filtered = filtered.filter(n => n.type === filter)
    }

    if (showOnlyUnread) {
      filtered = filtered.filter(n => !n.isRead)
    }

    return filtered
  }, [notifications, filter, showOnlyUnread])

  const unreadCount = useMemo(() => {
    return notifications.filter(n => !n.isRead).length
  }, [notifications])

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(n =>
        n.id === id ? { ...n, isRead: true, readAt: new Date() } : n
      )
    )
  }

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(n => (n.isRead ? n : { ...n, isRead: true, readAt: new Date() }))
    )
  }

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  const handleAction = (id, action) => {
    // Handle different actions
    switch (action) {
      case 'accept':
        alert('Request accepted!')
        deleteNotification(id)
        break
      case 'decline':
        alert('Request declined')
        deleteNotification(id)
        break
      case 'watch':
        alert('Opening video...')
        markAsRead(id)
        break
      default:
        break
    }
  }

  const getFilterCount = (type) => {
    if (type === 'all') return notifications.length
    return notifications.filter(n => n.type === type).length
  }

  const getUnreadCountByType = (type) => {
    if (type === 'all') return unreadCount
    return notifications.filter(n => n.type === type && !n.isRead).length
  }

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Notifications</h1>
            <p className="text-sm text-gray-600">
              {unreadCount > 0 ? (
                <span className="font-medium text-blue-600">{unreadCount} unread notification{unreadCount > 1 ? 's' : ''}</span>
              ) : (
                'All caught up!'
              )}
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
            >
              Mark all as read
            </button>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 flex-wrap">
          {[
            { key: 'all', label: 'All', icon: '📬' },
            { key: 'video', label: 'Videos', icon: '📹' },
            { key: 'request', label: 'Requests', icon: '👤' }
          ].map(({ key, label, icon }) => {
            const unreadInType = getUnreadCountByType(key)
            return (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                  filter === key
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                <span>{icon}</span>
                <span>{label}</span>
                {unreadInType > 0 && (
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    filter === key ? 'bg-blue-500' : 'bg-blue-100 text-blue-600'
                  }`}>
                    {unreadInType}
                  </span>
                )}
                <span className="text-xs opacity-75">({getFilterCount(key)})</span>
              </button>
            )
          })}
        </div>

        {/* Toggle unread only */}
        <div className="mt-4 flex items-center gap-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showOnlyUnread}
              onChange={(e) => setShowOnlyUnread(e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Show only unread</span>
          </label>
        </div>
      </div>

      {/* Notifications List */}
      {filteredNotifications.length > 0 ? (
        <div className="space-y-3">
          {filteredNotifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              onMarkAsRead={markAsRead}
              onDelete={deleteNotification}
              onAction={handleAction}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📭</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No notifications</h3>
          <p className="text-sm text-gray-500">
            {showOnlyUnread
              ? 'You have no unread notifications'
              : filter !== 'all'
              ? `No ${filter} notifications found`
              : 'You\'re all caught up!'}
          </p>
        </div>
      )}
    </div>
  )
}

export default Notification
