import React, { useState } from 'react'

const Feedback = () => {
  const [feedbackType, setFeedbackType] = useState('problem') // 'problem' or 'improvement'
  const [formData, setFormData] = useState({
    category: '',
    title: '',
    description: '',
    severity: '', // For problems only
    priority: '', // For improvements only
    rating: 0,
    email: '',
    allowContact: false
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const problemCategories = [
    { value: 'bug', label: 'Bug / Technical Issue', icon: '🐛' },
    { value: 'performance', label: 'Performance Issue', icon: '⚡' },
    { value: 'navigation', label: 'Navigation Problem', icon: '🧭' },
    { value: 'login', label: 'Login / Authentication', icon: '🔐' },
    { value: 'video', label: 'Video Playback Issue', icon: '📹' },
    { value: 'ui', label: 'UI / Display Issue', icon: '🎨' },
    { value: 'other', label: 'Other Problem', icon: '❓' }
  ]

  const improvementCategories = [
    { value: 'design', label: 'Design Improvement', icon: '🎨' },
    { value: 'feature', label: 'New Feature Request', icon: '✨' },
    { value: 'usability', label: 'Usability Enhancement', icon: '👆' },
    { value: 'performance', label: 'Performance Optimization', icon: '⚡' },
    { value: 'accessibility', label: 'Accessibility', icon: '♿' },
    { value: 'mobile', label: 'Mobile Experience', icon: '📱' },
    { value: 'other', label: 'Other Suggestion', icon: '💡' }
  ]

  const severityOptions = [
    { value: 'critical', label: 'Critical - App is unusable', color: 'red' },
    { value: 'high', label: 'High - Major functionality broken', color: 'orange' },
    { value: 'medium', label: 'Medium - Some features affected', color: 'yellow' },
    { value: 'low', label: 'Low - Minor inconvenience', color: 'blue' }
  ]

  const priorityOptions = [
    { value: 'high', label: 'High Priority', color: 'red' },
    { value: 'medium', label: 'Medium Priority', color: 'yellow' },
    { value: 'low', label: 'Low Priority', color: 'blue' }
  ]

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const handleRatingClick = (rating) => {
    handleChange('rating', rating)
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.category) {
      newErrors.category = 'Please select a category'
    }

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required'
    } else if (formData.title.trim().length < 5) {
      newErrors.title = 'Title must be at least 5 characters'
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required'
    } else if (formData.description.trim().length < 20) {
      newErrors.description = 'Description must be at least 20 characters'
    }

    if (feedbackType === 'problem' && !formData.severity) {
      newErrors.severity = 'Please select severity level'
    }

    if (feedbackType === 'improvement' && !formData.priority) {
      newErrors.priority = 'Please select priority level'
    }

    if (formData.allowContact && !formData.email.trim()) {
      newErrors.email = 'Email is required if you want to be contacted'
    } else if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      setIsSubmitting(true)
      
      // Simulate API call
      setTimeout(() => {
        console.log('Feedback submitted:', {
          type: feedbackType,
          ...formData
        })
        
        setIsSubmitting(false)
        setIsSubmitted(true)
        
        // Reset form after 3 seconds
        setTimeout(() => {
          setFormData({
            category: '',
            title: '',
            description: '',
            severity: '',
            priority: '',
            rating: 0,
            email: '',
            allowContact: false
          })
          setIsSubmitted(false)
        }, 3000)
      }, 1500)
    }
  }

  const handleReset = () => {
    setFormData({
      category: '',
      title: '',
      description: '',
      severity: '',
      priority: '',
      rating: 0,
      email: '',
      allowContact: false
    })
    setErrors({})
    setIsSubmitted(false)
  }

  const categories = feedbackType === 'problem' ? problemCategories : improvementCategories

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Feedback & Support</h1>
        <p className="text-sm text-gray-600">
          Help us improve by sharing your experience, reporting issues, or suggesting enhancements
        </p>
      </div>

      {/* Feedback Type Toggle */}
      <div className="mb-6 bg-white rounded-lg border border-gray-200 p-1 inline-flex">
        <button
          onClick={() => {
            setFeedbackType('problem')
            setFormData(prev => ({ ...prev, severity: '', priority: '', category: '' }))
            setErrors({})
          }}
          className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${
            feedbackType === 'problem'
              ? 'bg-red-600 text-white shadow-md'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <span className="flex items-center gap-2">
            <span>🐛</span>
            <span>Report Problem</span>
          </span>
        </button>
        <button
          onClick={() => {
            setFeedbackType('improvement')
            setFormData(prev => ({ ...prev, severity: '', priority: '', category: '' }))
            setErrors({})
          }}
          className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${
            feedbackType === 'improvement'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <span className="flex items-center gap-2">
            <span>💡</span>
            <span>Suggest Improvement</span>
          </span>
        </button>
      </div>

      {/* Success Message */}
      {isSubmitted && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
          <div className="text-2xl">✓</div>
          <div className="flex-1">
            <h3 className="font-semibold text-green-900">Thank you for your feedback!</h3>
            <p className="text-sm text-green-700">We've received your submission and will review it soon.</p>
          </div>
        </div>
      )}

      {/* Feedback Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            {feedbackType === 'problem' ? 'Report a Problem' : 'Suggest an Improvement'}
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            {feedbackType === 'problem' 
              ? 'Describe the issue you encountered'
              : 'Share your ideas to enhance user experience'}
          </p>
        </div>

        <div className="px-6 py-6 space-y-6">
          {/* Category Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Category <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {categories.map((category) => (
                <button
                  key={category.value}
                  type="button"
                  onClick={() => handleChange('category', category.value)}
                  className={`p-4 border-2 rounded-lg text-center transition-all ${
                    formData.category === category.value
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="text-2xl mb-2">{category.icon}</div>
                  <div className="text-xs font-medium text-gray-700">{category.label}</div>
                </button>
              ))}
            </div>
            {errors.category && (
              <p className="mt-2 text-sm text-red-600">{errors.category}</p>
            )}
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder={feedbackType === 'problem' 
                ? 'Brief description of the problem...'
                : 'What would you like to improve?'}
              className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 ${
                errors.title ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white'
              }`}
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-600">{errors.title}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Detailed Description <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder={feedbackType === 'problem'
                ? 'Please describe the problem in detail. Include steps to reproduce if possible...'
                : 'Explain your suggestion and how it would improve the user experience...'}
              rows={6}
              className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 resize-none ${
                errors.description ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white'
              }`}
            />
            <p className="mt-1 text-xs text-gray-500">
              {formData.description.length}/500 characters (minimum 20)
            </p>
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">{errors.description}</p>
            )}
          </div>

          {/* Severity (for problems) or Priority (for improvements) */}
          {feedbackType === 'problem' ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Severity Level <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {severityOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleChange('severity', option.value)}
                    className={`p-3 border-2 rounded-lg text-left transition-all ${
                      formData.severity === option.value
                        ? `border-${option.color}-600 bg-${option.color}-50`
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-sm font-medium text-gray-900">{option.label}</div>
                  </button>
                ))}
              </div>
              {errors.severity && (
                <p className="mt-2 text-sm text-red-600">{errors.severity}</p>
              )}
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Priority Level <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-3 gap-3">
                {priorityOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleChange('priority', option.value)}
                    className={`p-3 border-2 rounded-lg text-center transition-all ${
                      formData.priority === option.value
                        ? `border-${option.color}-600 bg-${option.color}-50`
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-sm font-medium text-gray-900">{option.label}</div>
                  </button>
                ))}
              </div>
              {errors.priority && (
                <p className="mt-2 text-sm text-red-600">{errors.priority}</p>
              )}
            </div>
          )}

          {/* Rating */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Overall Experience Rating
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => handleRatingClick(rating)}
                  className={`text-3xl transition-transform hover:scale-110 ${
                    formData.rating >= rating ? 'text-yellow-400' : 'text-gray-300'
                  }`}
                >
                  ⭐
                </button>
              ))}
              {formData.rating > 0 && (
                <span className="ml-2 text-sm text-gray-600">
                  {formData.rating === 5 ? 'Excellent' :
                   formData.rating === 4 ? 'Good' :
                   formData.rating === 3 ? 'Average' :
                   formData.rating === 2 ? 'Poor' : 'Very Poor'}
                </span>
              )}
            </div>
          </div>

          {/* Contact Information */}
          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-start gap-3 mb-4">
              <input
                type="checkbox"
                id="allowContact"
                checked={formData.allowContact}
                onChange={(e) => handleChange('allowContact', e.target.checked)}
                className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="allowContact" className="text-sm text-gray-700 cursor-pointer">
                I'd like to be contacted for follow-up questions
              </label>
            </div>
            {formData.allowContact && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="your.email@example.com"
                  className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 ${
                    errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                )}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
            <button
              type="submit"
              disabled={isSubmitting || isSubmitted}
              className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Submitting...</span>
                </>
              ) : isSubmitted ? (
                <>
                  <span>✓</span>
                  <span>Submitted</span>
                </>
              ) : (
                <>
                  <span>📤</span>
                  <span>Submit Feedback</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleReset}
              disabled={isSubmitting}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm disabled:opacity-50"
            >
              Reset
            </button>
          </div>
        </div>
      </form>

      {/* Help Section */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-semibold text-blue-900 mb-2">💡 Tips for Better Feedback</h3>
        <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
          <li>Be specific and provide clear details about the issue or suggestion</li>
          <li>Include steps to reproduce if reporting a bug</li>
          <li>Mention which device or browser you're using if relevant</li>
          <li>Share screenshots if possible (attach separately if needed)</li>
        </ul>
      </div>
    </div>
  )
}

export default Feedback
