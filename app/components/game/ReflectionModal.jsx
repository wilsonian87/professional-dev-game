'use client'

import { useState } from 'react'

export default function ReflectionModal({ onComplete, onClose }) {
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const reflectionQuestions = [
    {
      question: "What was the most valuable insight from your recent learning?",
      options: [
        "Technical skills need more practice",
        "Communication is key to success", 
        "Strategy drives better outcomes",
        "Creativity opens new possibilities"
      ]
    },
    {
      question: "How did you handle your last challenge differently than before?",
      options: [
        "I took more time to plan",
        "I asked for help earlier",
        "I used a new approach",
        "I learned from past mistakes"
      ]
    },
    {
      question: "What skill would you like to develop most this week?",
      options: [
        "Technical expertise",
        "Leadership abilities",
        "Communication skills",
        "Strategic thinking"
      ]
    },
    {
      question: "What feedback have you received that you want to act on?",
      options: [
        "Improve presentation skills",
        "Enhance technical knowledge",
        "Build better relationships",
        "Take more initiative"
      ]
    },
    {
      question: "How do you measure your professional growth?",
      options: [
        "Skill improvements",
        "Project completions",
        "Feedback from others",
        "Personal satisfaction"
      ]
    }
  ]

  // Select a random question
  const currentQuestion = reflectionQuestions[Math.floor(Math.random() * reflectionQuestions.length)]

  const handleAnswerSelect = (answer) => {
    setSelectedAnswer(answer)
  }

  const handleSubmit = () => {
    if (!selectedAnswer) return
    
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

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-blue-500 text-white p-6 rounded-t-lg">
          <div className="flex items-center space-x-3">
            <span className="text-3xl">🤔</span>
            <div>
              <h2 className="text-xl font-bold">Reflection Time</h2>
              <p className="text-sm opacity-90">Think about your professional journey</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Reflection Question
            </h3>
            <p className="text-gray-600 mb-4">
              Take a moment to reflect on this question. Your answer will help you grow!
            </p>
          </div>

          {/* Question */}
          <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="font-semibold text-blue-800 mb-3">Question:</h4>
            <p className="text-blue-900 text-lg italic">
              "{currentQuestion.question}"
            </p>
          </div>

          {/* Answer Options */}
          <div className="mb-6">
            <h4 className="font-semibold text-gray-800 mb-3">Choose your answer:</h4>
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(option)}
                  disabled={isSubmitting}
                  className={`w-full p-3 text-left rounded-lg border-2 transition-all duration-200 ${
                    selectedAnswer === option
                      ? 'border-blue-500 bg-blue-500 text-white'
                      : 'border-gray-300 text-gray-700 hover:border-blue-300 hover:bg-blue-50'
                  } ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Bonus Information */}
          <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center space-x-2">
              <span className="text-green-600 text-xl">🎁</span>
              <div>
                <h4 className="font-semibold text-green-800">Bonus Reward!</h4>
                <p className="text-green-700 text-sm">
                  Answering this reflection question gives you a 50% chance that your next roll will be an "Advance"!
                </p>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={!selectedAnswer || isSubmitting}
            className={`w-full p-4 rounded-lg font-semibold transition-all duration-200 ${
              selectedAnswer && !isSubmitting
                ? 'bg-blue-500 text-white hover:bg-blue-600 hover:scale-105'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Processing...</span>
              </div>
            ) : (
              'Submit Reflection'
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
