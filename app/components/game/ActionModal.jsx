'use client'

import { useState, useEffect } from 'react'

export default function ActionModal({ onComplete, onClose, currentPosition }) {
  const [selectedChoice, setSelectedChoice] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Action tile categories based on position
  const getActionCategory = (position) => {
    const categories = [
      { position: 7, name: 'Skill Build', icon: '🎯', color: 'bg-blue-500' },
      { position: 14, name: 'Networking', icon: '🤝', color: 'bg-green-500' },
      { position: 21, name: 'Showcase', icon: '🎭', color: 'bg-purple-500' },
      { position: 28, name: 'Strategy', icon: '🧠', color: 'bg-indigo-500' },
      { position: 35, name: 'Build', icon: '🏗️', color: 'bg-orange-500' },
      { position: 42, name: 'Leadership', icon: '👑', color: 'bg-red-500' }
    ]
    
    return categories.find(cat => cat.position === position) || categories[0]
  }

  const actionCategory = getActionCategory(currentPosition)

  // Sample challenges for each category
  const getChallenges = (category) => {
    const challenges = {
      'Skill Build': [
        'Complete an online course in your field',
        'Practice a new technique for 30 minutes',
        'Read a chapter from a professional book',
        'Watch an educational video and take notes',
        'Join a skill-building workshop'
      ],
      'Networking': [
        'Connect with a colleague you haven\'t spoken to',
        'Attend a professional meetup or event',
        'Reach out to someone in your desired role',
        'Share knowledge with a team member',
        'Join a professional online community'
      ],
      'Showcase': [
        'Present your work to your team',
        'Create a portfolio piece',
        'Share a success story in a meeting',
        'Document a project you completed',
        'Teach something to a colleague'
      ],
      'Strategy': [
        'Analyze your current project approach',
        'Plan your next quarter goals',
        'Review and optimize a process',
        'Research industry best practices',
        'Create a roadmap for improvement'
      ],
      'Build': [
        'Create a project template',
        'Build a reusable component',
        'Document a process or procedure',
        'Develop a training resource',
        'Construct a framework for future use'
      ],
      'Leadership': [
        'Mentor a team member',
        'Lead a small project or initiative',
        'Facilitate a team discussion',
        'Provide constructive feedback',
        'Take responsibility for a team goal'
      ]
    }
    
    return challenges[category.name] || challenges['Skill Build']
  }

  const challenges = getChallenges(actionCategory)

  const handleChoice = async (choice) => {
    setSelectedChoice(choice)
    setIsSubmitting(true)
    
    // Simulate processing time
    setTimeout(() => {
      if (choice === 'skill') {
        onComplete('skill_gain', 2) // Gain 2 skill points
      } else {
        onComplete('skip_ahead', 0) // Skip ahead, no skill points
      }
      setIsSubmitting(false)
    }, 1000)
  }

  const handleClose = () => {
    if (!isSubmitting) {
      onClose()
    }
  }

  // Prevent closing during submission
  useEffect(() => {
    if (isSubmitting) {
      const handleEscape = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault()
        }
      }
      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }
  }, [isSubmitting])

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className={`${actionCategory.color} text-white p-6 rounded-t-lg`}>
          <div className="flex items-center space-x-3">
            <span className="text-3xl">{actionCategory.icon}</span>
            <div>
              <h2 className="text-xl font-bold">Action Tile!</h2>
              <p className="text-sm opacity-90">{actionCategory.name}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Choose Your Path
            </h3>
            <p className="text-gray-600 mb-4">
              You've landed on an action tile! Choose how you want to proceed:
            </p>
          </div>

          {/* Challenge Display */}
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-2">Suggested Challenge:</h4>
            <p className="text-gray-700 italic">
              "{challenges[Math.floor(Math.random() * challenges.length)]}"
            </p>
          </div>

          {/* Choice Buttons */}
          <div className="space-y-4">
            <button
              onClick={() => handleChoice('skill')}
              disabled={isSubmitting}
              className={`w-full p-4 rounded-lg border-2 transition-all duration-200 ${
                selectedChoice === 'skill'
                  ? 'border-[#4F7942] bg-[#4F7942] text-white'
                  : 'border-[#4F7942] text-[#4F7942] hover:bg-[#4F7942] hover:text-white'
              } ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <div className="flex items-center justify-center space-x-2">
                <span className="text-xl">🎯</span>
                <div className="text-left">
                  <div className="font-semibold">Gain Skill Points</div>
                  <div className="text-sm opacity-90">Complete the challenge</div>
                </div>
              </div>
            </button>

            <button
              onClick={() => handleChoice('skip')}
              disabled={isSubmitting}
              className={`w-full p-4 rounded-lg border-2 transition-all duration-200 ${
                selectedChoice === 'skip'
                  ? 'border-[#F4A261] bg-[#F4A261] text-white'
                  : 'border-[#F4A261] text-[#F4A261] hover:bg-[#F4A261] hover:text-white'
              } ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <div className="flex items-center justify-center space-x-2">
                <span className="text-xl">⚡</span>
                <div className="text-left">
                  <div className="font-semibold">Skip Ahead</div>
                  <div className="text-sm opacity-90">Move 2 spaces forward</div>
                </div>
              </div>
            </button>
          </div>

          {/* Processing State */}
          {isSubmitting && (
            <div className="mt-6 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#4F7942] mx-auto mb-2"></div>
              <p className="text-gray-600">
                {selectedChoice === 'skill' ? 'Processing skill gain...' : 'Moving ahead...'}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        {!isSubmitting && (
          <div className="p-6 border-t border-gray-200">
            <button
              onClick={handleClose}
              className="w-full px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
