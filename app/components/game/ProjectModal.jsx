'use client'

import { useState } from 'react'

export default function ProjectModal({ onComplete, onClose }) {
  const [selectedTimeframe, setSelectedTimeframe] = useState(null)
  const [goalText, setGoalText] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const timeframes = [
    {
      id: 'today',
      name: 'Today',
      icon: '🌅',
      description: 'Set one small goal you can accomplish before end of day',
      color: 'bg-green-500'
    },
    {
      id: 'this_week',
      name: 'This Week',
      icon: '📅',
      description: 'Choose a skill to focus on developing this week',
      color: 'bg-blue-500'
    },
    {
      id: 'this_month',
      name: 'This Month',
      icon: '🗓️',
      description: 'Plan a larger project or learning milestone',
      color: 'bg-purple-500'
    },
    {
      id: 'this_year',
      name: 'This Year',
      icon: '🎯',
      description: 'Set a long-term professional development goal',
      color: 'bg-orange-500'
    }
  ]

  const handleTimeframeSelect = (timeframe) => {
    setSelectedTimeframe(timeframe)
  }

  const handleSubmit = () => {
    if (!selectedTimeframe || !goalText.trim()) return
    
    setIsSubmitting(true)
    
    // Simulate processing time
    setTimeout(() => {
      onComplete()
      setIsSubmitting(false)
    }, 1000)
  }

  const handleClose = () => {
    if (!isSubmitting) {
      onClose()
    }
  }

  const getPlaceholderText = () => {
    if (!selectedTimeframe) return "Select a timeframe first..."
    
    switch (selectedTimeframe.id) {
      case 'today':
        return "e.g., Complete the React tutorial, practice presentation skills..."
      case 'this_week':
        return "e.g., Master TypeScript basics, improve code review process..."
      case 'this_month':
        return "e.g., Build a portfolio project, attend 3 networking events..."
      case 'this_year':
        return "e.g., Get promoted to senior developer, learn a new programming language..."
      default:
        return "Describe your goal..."
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-purple-500 text-white p-6 rounded-t-lg">
          <div className="flex items-center space-x-3">
            <span className="text-3xl">🎯</span>
            <div>
              <h2 className="text-xl font-bold">Project Goal Setting</h2>
              <p className="text-sm opacity-90">Plan your next professional milestone</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Set Your Goal
            </h3>
            <p className="text-gray-600 mb-4">
              Take a moment to think about what you want to accomplish. Setting clear goals helps you grow!
            </p>
          </div>

          {/* Timeframe Selection */}
          <div className="mb-6">
            <h4 className="font-semibold text-gray-800 mb-3">Choose your timeframe:</h4>
            <div className="grid grid-cols-2 gap-3">
              {timeframes.map((timeframe) => (
                <button
                  key={timeframe.id}
                  onClick={() => handleTimeframeSelect(timeframe)}
                  disabled={isSubmitting}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                    selectedTimeframe?.id === timeframe.id
                      ? `border-${timeframe.color.replace('bg-', '')} ${timeframe.color} text-white`
                      : 'border-gray-300 text-gray-700 hover:border-purple-300 hover:bg-purple-50'
                  } ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-xl">{timeframe.icon}</span>
                    <span className="font-semibold">{timeframe.name}</span>
                  </div>
                  <p className="text-xs opacity-90">{timeframe.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Goal Input */}
          {selectedTimeframe && (
            <div className="mb-6">
              <h4 className="font-semibold text-gray-800 mb-3">
                What do you want to accomplish {selectedTimeframe.name.toLowerCase()}?
              </h4>
              <textarea
                value={goalText}
                onChange={(e) => setGoalText(e.target.value)}
                placeholder={getPlaceholderText()}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                disabled={isSubmitting}
              />
              <p className="text-xs text-gray-500 mt-1">
                Be specific and realistic about what you can achieve.
              </p>
            </div>
          )}

          {/* Bonus Information */}
          <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center space-x-2">
              <span className="text-green-600 text-xl">🎁</span>
              <div>
                <h4 className="font-semibold text-green-800">Bonus Reward!</h4>
                <p className="text-green-700 text-sm">
                  Setting a project goal gives you a 50% chance that your next roll will be an "Advance"!
                </p>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={!selectedTimeframe || !goalText.trim() || isSubmitting}
            className={`w-full p-4 rounded-lg font-semibold transition-all duration-200 ${
              selectedTimeframe && goalText.trim() && !isSubmitting
                ? 'bg-purple-500 text-white hover:bg-purple-600 hover:scale-105'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Setting goal...</span>
              </div>
            ) : (
              'Set Goal'
            )}
          </button>
        </div>

        {/* Footer */}
        {!isSubmitting && (
          <div className="p-6 border-t border-gray-200">
            <button
              onClick={handleClose}
              className="w-full px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              Skip for now
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
