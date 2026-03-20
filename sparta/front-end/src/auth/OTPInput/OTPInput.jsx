import React, { useState, useRef, useEffect } from 'react'

const OTPInput = ({ onComplete, onResend, email, isLoading = false, error = '' }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [timeLeft, setTimeLeft] = useState(60) // 1 minute = 60 seconds
  const [canResend, setCanResend] = useState(false)
  const inputRefs = useRef([])

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else {
      setCanResend(true)
    }
  }, [timeLeft])

  const handleChange = (index, value) => {
    // Only allow digits
    if (value && !/^\d$/.test(value)) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }

    // Auto-submit when all 6 digits are entered
    if (newOtp.every(digit => digit !== '') && index === 5) {
      handleSubmit(newOtp.join(''))
    }
  }

  const handleKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').trim()
    if (/^\d{6}$/.test(pastedData)) {
      const digits = pastedData.split('')
      setOtp(digits)
      inputRefs.current[5]?.focus()
      handleSubmit(pastedData)
    }
  }

  const handleSubmit = (otpValue) => {
    if (otpValue.length === 6 && onComplete) {
      onComplete(otpValue)
    }
  }

  const handleResend = async () => {
    if (canResend && onResend) {
      setTimeLeft(60)
      setCanResend(false)
      setOtp(['', '', '', '', '', ''])
      inputRefs.current[0]?.focus()
      await onResend()
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="space-y-6">
      {/* OTP Input Fields */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3 text-center">
          Enter the 6-digit code sent to <span className="font-semibold">{email}</span>
        </label>
        <div className="flex justify-center gap-2 mb-4">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              disabled={isLoading}
              className={`w-12 h-14 text-center text-2xl font-semibold border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                error
                  ? 'border-red-300 bg-red-50'
                  : digit
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-300 bg-white'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            />
          ))}
        </div>
        {error && (
          <p className="text-sm text-red-600 text-center mb-2">{error}</p>
        )}
      </div>

      {/* Timer and Resend */}
      <div className="text-center space-y-2">
        {!canResend ? (
          <p className="text-sm text-gray-600">
            Resend OTP in <span className="font-semibold text-blue-600">{formatTime(timeLeft)}</span>
          </p>
        ) : (
          <button
            type="button"
            onClick={handleResend}
            disabled={isLoading}
            className="text-sm text-blue-600 hover:text-blue-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Resend OTP
          </button>
        )}
      </div>

      {/* Manual Submit Button (optional, auto-submit is enabled) */}
      <button
        type="button"
        onClick={() => handleSubmit(otp.join(''))}
        disabled={isLoading || otp.some(digit => !digit)}
        className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Verifying...</span>
          </>
        ) : (
          <span>Verify OTP</span>
        )}
      </button>
    </div>
  )
}

export default OTPInput

