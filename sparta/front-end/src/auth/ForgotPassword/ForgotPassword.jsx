import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SPARTA_LOGO from '../../assets/SPARTA.png'
import OTPInput from '../OTPInput/OTPInput'

const ForgotPassword = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showOTP, setShowOTP] = useState(false)
  const [showPasswordReset, setShowPasswordReset] = useState(false)
  const [otpError, setOtpError] = useState('')
  const [isVerifyingOTP, setIsVerifyingOTP] = useState(false)
  const [userId, setUserId] = useState('')
  const [passwordData, setPasswordData] = useState({
    newPassword: '',
    confirmPassword: ''
  })
  const [passwordErrors, setPasswordErrors] = useState({})
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const checkEmailExists = async (email) => {
    try {
      const response = await fetch(`http://localhost:8000/account/auth/email-exists?email=${encodeURIComponent(email)}`)
      if (response.ok) {
        const exists = await response.json()
        return exists
      }
      return false
    } catch (error) {
      console.error('Email check error:', error)
      return false
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!email.trim()) {
      setError('Email is required')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address')
      return
    }

    setIsLoading(true)
    
    try {
      // Check if email exists
      const emailExists = await checkEmailExists(email)
      if (!emailExists) {
        setError('Email does not exist. Please check your email address or sign up.')
        setIsLoading(false)
        return
      }

      // API call to forgot password endpoint
      const response = await fetch('http://localhost:8000/account/auth/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email
        })
      })

      if (response.ok) {
        // Show OTP input section
        setShowOTP(true)
        setError('')
      } else {
        const errorData = await response.json().catch(() => ({ error: 'Failed to send OTP' }))
        if (response.status === 404) {
          setError('Email does not exist. Please check your email address or sign up.')
        } else {
          setError(errorData.error || 'Failed to send OTP. Please try again.')
        }
      }
    } catch (error) {
      console.error('Forgot password error:', error)
      setError('Network error. Please try again later.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleOTPComplete = async (otp) => {
    setIsVerifyingOTP(true)
    setOtpError('')
    
    try {
      const response = await fetch('http://localhost:8000/account/auth/verify-forgot-password-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          otp: otp
        })
      })

      if (response.ok) {
        const data = await response.json()
        // Store userId from response
        if (data.user && data.user.id) {
          setUserId(data.user.id)
        }
        // Store token according to API documentation
        if (data.token) {
          localStorage.setItem('token', data.token)
        }
        // Show password reset form instead of navigating
        setShowOTP(false)
        setShowPasswordReset(true)
        setOtpError('')
      } else {
        const errorData = await response.json().catch(() => ({ error: 'OTP verification failed' }))
        setOtpError(errorData.error || 'Invalid OTP. Please try again.')
      }
    } catch (error) {
      console.error('OTP verification error:', error)
      setOtpError('Network error. Please try again later.')
    } finally {
      setIsVerifyingOTP(false)
    }
  }

  const handleResendOTP = async () => {
    try {
      const response = await fetch('http://localhost:8000/account/auth/resend-forgot-password-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email
        })
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Failed to resend OTP' }))
        setOtpError(errorData.error || 'Failed to resend OTP. Please try again.')
      } else {
        setOtpError('')
      }
    } catch (error) {
      console.error('Resend OTP error:', error)
      setOtpError('Network error. Please try again later.')
    }
  }

  const validatePassword = () => {
    const newErrors = {}

    if (!passwordData.newPassword) {
      newErrors.newPassword = 'Password is required'
    } else if (passwordData.newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters'
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(passwordData.newPassword)) {
      newErrors.newPassword = 'Password must contain uppercase, lowercase, and number'
    }

    if (!passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (passwordData.newPassword !== passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    setPasswordErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handlePasswordChange = (field, value) => {
    setPasswordData(prev => ({
      ...prev,
      [field]: value
    }))
    // Clear error for this field
    if (passwordErrors[field]) {
      setPasswordErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const handlePasswordReset = async (e) => {
    e.preventDefault()
    
    if (!validatePassword()) return

    if (!userId) {
      setPasswordErrors({ submit: 'User ID is missing. Please start over.' })
      return
    }

    setIsUpdatingPassword(true)
    setPasswordErrors({})
    
    try {
      // Call update password API with credentials to send cookies
      const response = await fetch('http://localhost:8000/account/auth/updatepassword', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // Important: sends cookies
        body: JSON.stringify({
          userId: userId,
          newPassword: passwordData.newPassword
        })
      })

      if (response.ok) {
        // Password updated successfully, navigate to dashboard
        navigate('/home')
      } else {
        const errorText = await response.text()
        setPasswordErrors({ submit: errorText || 'Failed to update password. Please try again.' })
      }
    } catch (error) {
      console.error('Update password error:', error)
      setPasswordErrors({ submit: 'Network error. Please try again later.' })
    } finally {
      setIsUpdatingPassword(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <img 
              src={SPARTA_LOGO} 
              alt="SPARTA Logo" 
              className="h-16 w-auto"
            />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Forgot Password?</h1>
          <p className="text-gray-600">
            No worries! Enter your email address and we'll send you a link to reset your password.
          </p>
        </div>

        {/* Forgot Password Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          {!showOTP && !showPasswordReset ? (
            <>
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Email Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      setError('')
                    }}
                    placeholder="Enter your email"
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 transition-colors ${
                      error ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white'
                    }`}
                  />
                  {error && (
                    <p className="mt-1 text-sm text-red-600">{error}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <span>Send OTP</span>
                  )}
                </button>
              </form>

              {/* Back to Login Link */}
              <div className="mt-6 text-center">
                <Link
                  to="/login"
                  className="text-sm text-blue-600 hover:text-blue-700 font-semibold"
                >
                  ← Back to Login
                </Link>
              </div>
            </>
          ) : showOTP ? (
            <>
              {/* OTP Verification Section */}
              <div className="space-y-4">
                <div className="text-center mb-6">
                  <div className="text-4xl mb-3">📧</div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Verify Your Email</h2>
                  <p className="text-sm text-gray-600">
                    We've sent a 6-digit code to <span className="font-semibold">{email}</span>
                  </p>
                </div>
                
                <OTPInput
                  onComplete={handleOTPComplete}
                  onResend={handleResendOTP}
                  email={email}
                  isLoading={isVerifyingOTP}
                  error={otpError}
                />
              </div>

              {/* Back to Email Form */}
              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setShowOTP(false)
                    setOtpError('')
                  }}
                  className="text-sm text-gray-600 hover:text-gray-700"
                >
                  ← Back to email form
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Password Reset Form Section */}
              <div className="space-y-4">
                <div className="text-center mb-6">
                  <div className="text-4xl mb-3">🔒</div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Set New Password</h2>
                  <p className="text-sm text-gray-600">
                    Please enter your new password below
                  </p>
                </div>
                
                <form onSubmit={handlePasswordReset} className="space-y-4">
                  {/* New Password Field */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      New Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={passwordData.newPassword}
                        onChange={(e) => handlePasswordChange('newPassword', e.target.value)}
                        placeholder="Enter new password"
                        className={`w-full px-4 py-3 pr-12 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 transition-colors ${
                          passwordErrors.newPassword ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                      >
                        {showPassword ? '👁️' : '👁️‍🗨️'}
                      </button>
                    </div>
                    {passwordErrors.newPassword && (
                      <p className="mt-1 text-xs text-red-600">{passwordErrors.newPassword}</p>
                    )}
                    <p className="mt-1 text-xs text-gray-500">
                      Must contain uppercase, lowercase, and number
                    </p>
                  </div>

                  {/* Confirm Password Field */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={passwordData.confirmPassword}
                        onChange={(e) => handlePasswordChange('confirmPassword', e.target.value)}
                        placeholder="Confirm new password"
                        className={`w-full px-4 py-3 pr-12 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 transition-colors ${
                          passwordErrors.confirmPassword ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                      >
                        {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                      </button>
                    </div>
                    {passwordErrors.confirmPassword && (
                      <p className="mt-1 text-xs text-red-600">{passwordErrors.confirmPassword}</p>
                    )}
                    {passwordData.confirmPassword && 
                     passwordData.newPassword === passwordData.confirmPassword && 
                     !passwordErrors.confirmPassword && (
                      <p className="mt-1 text-xs text-green-600">✓ Passwords match</p>
                    )}
                  </div>

                  {/* Submit Error */}
                  {passwordErrors.submit && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-sm text-red-600">{passwordErrors.submit}</p>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isUpdatingPassword}
                    className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isUpdatingPassword ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Updating password...</span>
                      </>
                    ) : (
                      <span>Update Password</span>
                    )}
                  </button>
                </form>
              </div>
            </>
          )}
        </div>

        {/* Help Text */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Remember your password? <Link to="/login" className="text-blue-600 hover:text-blue-700 font-semibold">Sign in</Link></p>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword

