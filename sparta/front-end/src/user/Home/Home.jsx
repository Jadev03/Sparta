import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react'

// Dummy video data generator
const generateDummyVideos = (count) => {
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

  return Array.from({ length: count }, (_, index) => ({
    id: `video-${index + 1}`,
    title: titles[index % titles.length] + ` - Part ${Math.floor(index / titles.length) + 1}`,
    channel: channels[index % channels.length],
    channelAvatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(channels[index % channels.length])}&background=random&size=128`,
    thumbnail: `https://picsum.photos/seed/video-${index}/640/360`,
    views: Math.floor(Math.random() * 5000000) + 1000,
    duration: `${Math.floor(Math.random() * 60) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
    uploadDate: `${Math.floor(Math.random() * 30) + 1} ${['hours', 'days', 'weeks', 'months'][Math.floor(Math.random() * 4)]} ago`
  }))
}

const VideoCard = ({ video }) => {
  const formatViews = (views) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M views`
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K views`
    return `${views} views`
  }

  return (
    <div className="cursor-pointer group animate-fadeIn">
      <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-gray-200 mb-2">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-1.5 py-0.5 rounded">
          {video.duration}
        </div>
      </div>
      <div className="flex gap-3">
        <div className="flex-shrink-0">
          <img
            src={video.channelAvatar}
            alt={video.channel}
            className="w-10 h-10 rounded-full"
            loading="lazy"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {video.title}
          </h3>
          <p className="text-xs text-gray-600 mt-1 truncate">
            {video.channel}
          </p>
          <p className="text-xs text-gray-500 mt-0.5">
            {formatViews(video.views)} • {video.uploadDate}
          </p>
        </div>
      </div>
    </div>
  )
}


const Home = () => {
  const [displayedVideos, setDisplayedVideos] = useState(12) // Initial number of videos to show
  const [isLoading, setIsLoading] = useState(false)
  const videosPerLoad = 12 // Number of videos to load each time
  const observerTarget = useRef(null)
  
  // Generate dummy videos (total 120 videos for infinite scroll demo)
  const allVideos = useMemo(() => generateDummyVideos(120), [])
  
  // Get videos to display
  const currentVideos = useMemo(() => {
    return allVideos.slice(0, displayedVideos)
  }, [allVideos, displayedVideos])

  // Check if all videos are loaded
  const hasMore = displayedVideos < allVideos.length

  // Load more videos
  const loadMoreVideos = useCallback(() => {
    if (isLoading || displayedVideos >= allVideos.length) return
    
    setIsLoading(true)
    // Simulate loading delay for better UX
    setTimeout(() => {
      setDisplayedVideos(prev => Math.min(prev + videosPerLoad, allVideos.length))
      setIsLoading(false)
    }, 500)
  }, [isLoading, displayedVideos, allVideos.length, videosPerLoad])

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          loadMoreVideos()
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
  }, [hasMore, isLoading, loadMoreVideos])

  return (
    <div className="w-full max-w-7xl">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Recommended Videos</h1>
        <p className="text-sm text-gray-600">
          Showing {currentVideos.length} of {allVideos.length} videos
        </p>
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {currentVideos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>

      {/* Loading indicator and observer target */}
      {hasMore && (
        <div ref={observerTarget} className="flex justify-center items-center py-8">
          {isLoading && (
            <div className="flex items-center gap-2 text-gray-600">
              <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm">Loading more videos...</span>
            </div>
          )}
        </div>
      )}

      {/* End of content message */}
      {!hasMore && currentVideos.length > 0 && (
        <div className="text-center py-8 text-gray-500 text-sm">
          You've reached the end! No more videos to load.
        </div>
      )}
    </div>
  )
}

export default Home