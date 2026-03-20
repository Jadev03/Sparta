import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react'

// Generate dummy watch history
const generateWatchHistory = () => {
  const channels = [
    'Tech Channel', 'Gaming Hub', 'Music Vibes', 'Cooking Master', 
    'Travel Diaries', 'Fitness Zone', 'Comedy Central', 'Education Plus',
    'Art Studio', 'Sports Network', 'News Today', 'Science Lab'
  ]
  
  const titles = [
    'Amazing Tutorial: Learn React in 10 Minutes',
    'Top 10 Tips for Better Performance',
    'Ultimate Guide to Modern Web Development',
    'Building Beautiful UIs with Tailwind CSS',
    'Mastering JavaScript: Advanced Concepts',
    'Complete Guide to API Integration',
    'Design Patterns Explained Simply',
    'Full Stack Development Journey',
    'Creating Responsive Web Applications',
    'Best Practices for Clean Code',
    'Understanding State Management',
    'Deploying Applications to Production',
    'Testing Strategies for Web Apps',
    'Optimizing Performance Tips',
    'Security Best Practices',
    'Database Design Fundamentals',
    'RESTful API Development',
    'GraphQL Deep Dive',
    'Microservices Architecture',
    'Cloud Computing Essentials'
  ]

  const history = []
  const now = new Date()

  // Generate 50 watched videos
  for (let i = 0; i < 50; i++) {
    const watchedAt = new Date(now.getTime() - Math.random() * 30 * 24 * 60 * 60 * 1000) // Last 30 days
    const watchProgress = Math.random() > 0.3 ? Math.floor(Math.random() * 100) : 100 // 70% chance of partial watch
    const channel = channels[Math.floor(Math.random() * channels.length)]
    
    history.push({
      id: `history-${i + 1}`,
      title: titles[Math.floor(Math.random() * titles.length)],
      channel,
      channelAvatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(channel)}&background=random&size=128`,
      thumbnail: `https://picsum.photos/seed/history-${i}/640/360`,
      duration: `${Math.floor(Math.random() * 60) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      views: Math.floor(Math.random() * 5000000) + 1000,
      watchedAt,
      watchProgress, // Percentage watched
      isFullyWatched: watchProgress === 100
    })
  }

  // Sort by most recently watched
  return history.sort((a, b) => b.watchedAt - a.watchedAt)
}

const HistoryVideoCard = ({ video, onRemove, onWatchAgain }) => {
  const formatViews = (views) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M views`
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K views`
    return `${views} views`
  }

  const formatTimeAgo = (timestamp) => {
    const now = new Date()
    const diff = now - timestamp
    const seconds = Math.floor(diff / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)
    const weeks = Math.floor(days / 7)

    if (weeks > 0) return `${weeks} week${weeks > 1 ? 's' : ''} ago`
    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`
    return 'Just now'
  }

  const getTimeGroup = (timestamp) => {
    const now = new Date()
    const diff = now - timestamp
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    
    if (days === 0) return 'Today'
    if (days === 1) return 'Yesterday'
    if (days < 7) return 'This Week'
    if (days < 30) return 'This Month'
    return 'Older'
  }

  return (
    <div className="group relative bg-white rounded-lg border border-gray-200 hover:shadow-md transition-all duration-200 overflow-hidden">
      <div className="flex gap-4 p-4">
        {/* Thumbnail */}
        <div className="relative flex-shrink-0 w-48 h-32 rounded-lg overflow-hidden bg-gray-200">
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          
          {/* Duration Badge */}
          <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-1.5 py-0.5 rounded">
            {video.duration}
          </div>

          {/* Watch Progress Bar */}
          {video.watchProgress < 100 && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700 bg-opacity-30">
              <div 
                className="h-full bg-red-600 transition-all"
                style={{ width: `${video.watchProgress}%` }}
              ></div>
            </div>
          )}

          {/* Fully Watched Badge */}
          {video.isFullyWatched && (
            <div className="absolute top-2 right-2 bg-green-600 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
              <span>✓</span>
              <span>Watched</span>
            </div>
          )}

          {/* Play Overlay on Hover */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-12 h-12 bg-white bg-opacity-90 rounded-full flex items-center justify-center">
                <span className="text-2xl ml-1">▶</span>
              </div>
            </div>
          </div>
        </div>

        {/* Video Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-base text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors flex-1">
              {video.title}
            </h3>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onRemove(video.id)
              }}
              className="flex-shrink-0 text-gray-400 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100"
              title="Remove from history"
            >
              ✕
            </button>
          </div>

          <div className="flex items-center gap-2 mb-2">
            <img
              src={video.channelAvatar}
              alt={video.channel}
              className="w-6 h-6 rounded-full"
              loading="lazy"
            />
            <p className="text-sm text-gray-600 truncate">{video.channel}</p>
          </div>

          <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
            <span>{formatViews(video.views)}</span>
            <span>•</span>
            <span>{formatTimeAgo(video.watchedAt)}</span>
            {video.watchProgress < 100 && (
              <>
                <span>•</span>
                <span className="text-blue-600 font-medium">{video.watchProgress}% watched</span>
              </>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onWatchAgain(video.id)}
              className="px-4 py-1.5 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <span>▶</span>
              {video.watchProgress < 100 ? 'Continue Watching' : 'Watch Again'}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onRemove(video.id)
              }}
              className="px-4 py-1.5 text-sm font-medium bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

const History = () => {
  const [allHistory, setAllHistory] = useState(() => generateWatchHistory())
  const [displayedHistory, setDisplayedHistory] = useState(15)
  const [isLoading, setIsLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const observerTarget = useRef(null)
  const historyPerLoad = 15

  // Filter by search
  const filteredHistory = useMemo(() => {
    if (!searchQuery.trim()) return allHistory
    
    const query = searchQuery.toLowerCase()
    return allHistory.filter(video =>
      video.title.toLowerCase().includes(query) ||
      video.channel.toLowerCase().includes(query)
    )
  }, [allHistory, searchQuery])

  // Get displayed videos
  const currentHistory = useMemo(() => {
    return filteredHistory.slice(0, displayedHistory)
  }, [filteredHistory, displayedHistory])

  const hasMore = displayedHistory < filteredHistory.length

  // Group by time
  const groupedHistory = useMemo(() => {
    const groups = {
      'Today': [],
      'Yesterday': [],
      'This Week': [],
      'This Month': [],
      'Older': []
    }

    currentHistory.forEach(video => {
      const now = new Date()
      const diff = now - video.watchedAt
      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      
      if (days === 0) groups['Today'].push(video)
      else if (days === 1) groups['Yesterday'].push(video)
      else if (days < 7) groups['This Week'].push(video)
      else if (days < 30) groups['This Month'].push(video)
      else groups['Older'].push(video)
    })

    return groups
  }, [currentHistory])

  // Load more videos
  const loadMoreHistory = useCallback(() => {
    if (isLoading || displayedHistory >= filteredHistory.length) return
    
    setIsLoading(true)
    setTimeout(() => {
      setDisplayedHistory(prev => Math.min(prev + historyPerLoad, filteredHistory.length))
      setIsLoading(false)
    }, 500)
  }, [isLoading, displayedHistory, filteredHistory.length, historyPerLoad])

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          loadMoreHistory()
        }
      },
      { threshold: 0.1 }
    )

    const currentTarget = observerTarget.current
    if (currentTarget) {
      observer.observe(currentTarget)
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget)
      }
    }
  }, [hasMore, isLoading, loadMoreHistory])

  const handleRemove = (id) => {
    setAllHistory(prev => prev.filter(v => v.id !== id))
    if (displayedHistory > filteredHistory.length - 1) {
      setDisplayedHistory(prev => Math.max(prev - 1, historyPerLoad))
    }
  }

  const handleWatchAgain = (id) => {
    const video = allHistory.find(v => v.id === id)
    alert(`Opening video: ${video.title}`)
    // Update watch time
    setAllHistory(prev =>
      prev.map(v => v.id === id ? { ...v, watchedAt: new Date() } : v)
    )
  }

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all watch history?')) {
      setAllHistory([])
      setDisplayedHistory(historyPerLoad)
    }
  }

  const totalWatched = allHistory.length
  const fullyWatched = allHistory.filter(v => v.isFullyWatched).length

  return (
    <div className="w-full max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Watch History</h1>
            <p className="text-sm text-gray-600">
              {totalWatched > 0 ? (
                <>
                  {totalWatched} video{totalWatched > 1 ? 's' : ''} watched
                  {fullyWatched > 0 && (
                    <span className="ml-2 text-green-600">
                      • {fullyWatched} fully watched
                    </span>
                  )}
                </>
              ) : (
                'No watch history yet'
              )}
            </p>
          </div>
          {allHistory.length > 0 && (
            <button
              onClick={handleClearAll}
              className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
            >
              Clear All History
            </button>
          )}
        </div>

        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search watch history..."
            className="w-full px-4 py-3 pl-11 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl">🔍</span>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* History List */}
      {currentHistory.length > 0 ? (
        <div className="space-y-6">
          {Object.entries(groupedHistory).map(([groupName, videos]) => {
            if (videos.length === 0) return null
            
            return (
              <div key={groupName}>
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <span>{groupName}</span>
                  <span className="text-sm font-normal text-gray-500">
                    ({videos.length})
                  </span>
                </h2>
                <div className="space-y-3">
                  {videos.map((video) => (
                    <HistoryVideoCard
                      key={video.id}
                      video={video}
                      onRemove={handleRemove}
                      onWatchAgain={handleWatchAgain}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <div className="text-6xl mb-4">📺</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {searchQuery ? 'No results found' : 'No watch history'}
          </h3>
          <p className="text-sm text-gray-500">
            {searchQuery 
              ? `No videos match "${searchQuery}" in your watch history`
              : 'Videos you watch will appear here'}
          </p>
        </div>
      )}

      {/* Loading indicator and observer target */}
      {hasMore && (
        <div ref={observerTarget} className="flex justify-center items-center py-8">
          {isLoading && (
            <div className="flex items-center gap-2 text-gray-600">
              <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm">Loading more history...</span>
            </div>
          )}
        </div>
      )}

      {/* End of content message */}
      {!hasMore && currentHistory.length > 0 && (
        <div className="text-center py-8 text-gray-500 text-sm">
          You've reached the end of your watch history!
        </div>
      )}
    </div>
  )
}

export default History
