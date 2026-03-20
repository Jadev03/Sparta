import React from 'react'

const AboutUS = () => {
  const features = [
    {
      icon: '📹',
      title: 'Educational Video Content',
      description: 'Access a vast library of educational videos covering various subjects and topics. Learn at your own pace with high-quality content from expert instructors.'
    },
    {
      icon: '💬',
      title: 'Interactive Video Chat',
      description: 'Engage in real-time discussions with other learners in each video section. Ask questions, share insights, and collaborate with a community of learners.'
    },
    {
      icon: '👥',
      title: 'Community Learning',
      description: 'Connect with fellow students, share knowledge, and learn together. Build your network and enhance your learning experience through collaboration.'
    },
    {
      icon: '📚',
      title: 'Organized Learning Paths',
      description: 'Follow structured learning paths tailored to your educational goals. Track your progress and achieve milestones as you advance.'
    },
    {
      icon: '🔔',
      title: 'Stay Updated',
      description: 'Get notified about new video uploads, responses to your questions, and important updates from your favorite instructors.'
    },
    {
      icon: '⭐',
      title: 'Personalized Experience',
      description: 'Save your favorite videos, track your watch history, and customize your learning journey according to your preferences.'
    }
  ]

  const howItWorks = [
    {
      step: '1',
      title: 'Browse & Discover',
      description: 'Explore our extensive collection of educational videos across various subjects and topics.'
    },
    {
      step: '2',
      title: 'Watch & Learn',
      description: 'Watch high-quality educational content at your own pace, pause, rewind, and replay as needed.'
    },
    {
      step: '3',
      title: 'Engage & Discuss',
      description: 'Join conversations in each video section. Ask questions, share your thoughts, and learn from others.'
    },
    {
      step: '4',
      title: 'Connect & Grow',
      description: 'Build connections with fellow learners, share knowledge, and enhance your learning experience together.'
    }
  ]

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="mb-12 text-center">
        <div className="mb-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Welcome to <span className="text-blue-600">SPARTA</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            An innovative education platform where learning meets interaction. 
            Watch educational videos and engage in meaningful discussions with a community of learners.
          </p>
        </div>
        <div className="flex items-center justify-center gap-4 text-6xl">
          <span>📚</span>
          <span>🎓</span>
          <span>💡</span>
        </div>
      </div>

      {/* Mission Section */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200 p-8 mb-12">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Our Mission</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            To democratize education by providing accessible, high-quality learning content 
            and fostering a collaborative learning environment where students can learn, 
            discuss, and grow together.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="text-center">
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="font-semibold text-gray-900 mb-2">Accessible Learning</h3>
            <p className="text-sm text-gray-600">
              Making quality education available to everyone, anywhere, anytime.
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-3">🤝</div>
            <h3 className="font-semibold text-gray-900 mb-2">Collaborative Community</h3>
            <p className="text-sm text-gray-600">
              Building a supportive learning community where knowledge is shared freely.
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-3">🚀</div>
            <h3 className="font-semibold text-gray-900 mb-2">Continuous Growth</h3>
            <p className="text-sm text-gray-600">
              Empowering learners to achieve their educational goals and beyond.
            </p>
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div className="mb-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Key Features</h2>
          <p className="text-gray-600">
            Discover what makes our platform unique and effective for learning
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div className="mb-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">How It Works</h2>
          <p className="text-gray-600">
            Get started with our platform in four simple steps
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {howItWorks.map((item, index) => (
            <div
              key={index}
              className="relative bg-white rounded-lg border border-gray-200 p-6 text-center"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                {item.step}
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video & Chat Feature Highlight */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200 p-8 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="text-5xl mb-4">📹</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Watch Educational Videos</h3>
            <p className="text-gray-700 mb-4">
              Access a comprehensive library of educational content covering a wide range of subjects. 
              Our videos are designed to be engaging, informative, and easy to follow.
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-1">✓</span>
                <span>High-quality video content from expert instructors</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-1">✓</span>
                <span>Learn at your own pace with pause and replay</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-1">✓</span>
                <span>Organized by subjects and difficulty levels</span>
              </li>
            </ul>
          </div>
          <div>
            <div className="text-5xl mb-4">💬</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Chat in Video Sections</h3>
            <p className="text-gray-700 mb-4">
              Each video has its own discussion section where you can interact with other learners. 
              Ask questions, share insights, and get help from the community.
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-1">✓</span>
                <span>Real-time discussions with fellow learners</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-1">✓</span>
                <span>Ask questions and get answers from the community</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-1">✓</span>
                <span>Share your thoughts and learn from others</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="mb-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Why Choose SPARTA?</h2>
          <p className="text-gray-600">
            Experience the benefits of our interactive learning platform
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6 flex items-start gap-4">
            <div className="text-3xl flex-shrink-0">🎓</div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Comprehensive Learning</h3>
              <p className="text-sm text-gray-600">
                Access a wide variety of educational content across multiple subjects and topics, 
                all in one convenient platform.
              </p>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 flex items-start gap-4">
            <div className="text-3xl flex-shrink-0">💡</div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Interactive Learning</h3>
              <p className="text-sm text-gray-600">
                Engage with content through video discussions, making learning more interactive 
                and collaborative than traditional methods.
              </p>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 flex items-start gap-4">
            <div className="text-3xl flex-shrink-0">⏰</div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Learn Anytime, Anywhere</h3>
              <p className="text-sm text-gray-600">
                Study at your own pace and schedule. Our platform is accessible whenever 
                and wherever you need it.
              </p>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 flex items-start gap-4">
            <div className="text-3xl flex-shrink-0">🌐</div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Global Community</h3>
              <p className="text-sm text-gray-600">
                Connect with learners from around the world, share knowledge, and 
                expand your learning network.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Start Learning?</h2>
        <p className="text-lg mb-6 text-blue-100">
          Join thousands of learners who are already enhancing their education with SPARTA
        </p>
        <div className="flex items-center justify-center gap-4">
          <button className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
            Explore Videos
          </button>
          <button className="px-6 py-3 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 transition-colors border border-blue-500">
            Get Started
          </button>
        </div>
      </div>

      {/* Footer Note */}
      <div className="mt-8 text-center text-gray-500 text-sm">
        <p>
          SPARTA - Empowering Education Through Interactive Learning
        </p>
        <p className="mt-2">
          © 2024 SPARTA Education Platform. All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default AboutUS
