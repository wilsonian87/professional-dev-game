'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import CategorySelector from '../components/game/CategorySelector'
import QuestionCard from '../components/game/QuestionCard'
import PlayerStats from '../components/game/PlayerStats'
import { RPGStorage } from '../lib/rpgStorage'

export default function GamePage() {
  const router = useRouter()
  const [currentView, setCurrentView] = useState('categories') // 'categories', 'question'
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [playerProgress, setPlayerProgress] = useState(null)
  const [categoryLockouts, setCategoryLockouts] = useState([])

  useEffect(() => {
    initializeGame()
  }, [])

  const initializeGame = () => {
    // Check if player exists, if not create one
    let progress = RPGStorage.getPlayerProgress()
    if (!progress) {
      // Create new player with default name
      progress = RPGStorage.createNewPlayer('Player')
    }
    
    setPlayerProgress(progress)
    setCategoryLockouts(progress.categoryLockouts || [])
  }

  const handleCategorySelect = (categoryKey) => {
    setSelectedCategory(categoryKey)
    setCurrentView('question')
  }

  const handleQuestionComplete = (result) => {
    // Update player progress
    RPGStorage.updatePlayerXP(result.category, result.xpEarned, result.correct)
    
    // Add category lockout if incorrect
    if (!result.correct) {
      RPGStorage.addCategoryLockout(result.category)
      setCategoryLockouts(prev => [...prev, result.category])
    }
    
    // Refresh player progress
    const updatedProgress = RPGStorage.getPlayerProgress()
    setPlayerProgress(updatedProgress)
    
    // Return to category selection
    setCurrentView('categories')
    setSelectedCategory(null)
  }

  const handleWildCard = (wildCardType) => {
    // Apply wild card effects
    RPGStorage.applyWildCard(wildCardType)
    
    // Refresh player progress
    const updatedProgress = RPGStorage.getPlayerProgress()
    setPlayerProgress(updatedProgress)
  }

  const handleBackToCategories = () => {
    setCurrentView('categories')
    setSelectedCategory(null)
  }

  const handleClearLockouts = () => {
    RPGStorage.clearCategoryLockouts()
    setCategoryLockouts([])
    
    // Refresh player progress
    const updatedProgress = RPGStorage.getPlayerProgress()
    setPlayerProgress(updatedProgress)
  }

  if (!playerProgress) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center">
        <div className="text-center">
          <h1 className="game-title mb-4">Loading Game...</h1>
          <p className="text-lg text-gray-600">Preparing your professional development journey</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push('/')}
                className="text-[#7C9885] hover:text-[#6A8A73] transition-colors"
              >
                ← Back to Home
              </button>
              <div className="w-px h-6 bg-gray-300"></div>
              <h1 className="text-xl font-bold text-gray-800">Professional Development RPG</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-sm text-gray-600">Welcome back,</div>
                <div className="font-semibold text-gray-800">{playerProgress.name}</div>
              </div>
              <button
                onClick={() => router.push('/character-creation')}
                className="btn-secondary text-sm px-4 py-2"
              >
                Edit Profile
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Sidebar - Player Stats */}
          <div className="lg:col-span-1">
            <PlayerStats />
            
            {/* Quick Actions */}
            <div className="stats-card mt-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={handleClearLockouts}
                  disabled={categoryLockouts.length === 0}
                  className={`w-full text-left p-3 rounded-xl transition-all duration-200 ${
                    categoryLockouts.length === 0
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-red-50 text-red-700 hover:bg-red-100'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span>🔓</span>
                    <span>Clear Lockouts ({categoryLockouts.length})</span>
                  </div>
                </button>
                
                <button
                  onClick={() => router.push('/leaderboard')}
                  className="w-full text-left p-3 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 transition-all duration-200"
                >
                  <div className="flex items-center space-x-2">
                    <span>🏆</span>
                    <span>View Leaderboard</span>
                  </div>
                </button>
                
                <button
                  onClick={() => {
                    RPGStorage.clearAllData()
                    router.push('/character-creation')
                  }}
                  className="w-full text-left p-3 rounded-xl bg-gray-50 text-gray-700 hover:bg-gray-100 transition-all duration-200"
                >
                  <div className="flex items-center space-x-2">
                    <span>🔄</span>
                    <span>Start New Game</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Main Game Area */}
          <div className="lg:col-span-3">
            {currentView === 'categories' && (
              <div>
                {/* Header */}
                <div className="text-center mb-8">
                  <h2 className="game-title text-4xl mb-4">Skill Tree Mastery</h2>
                  <p className="text-xl text-gray-600">
                    Choose your path and build your professional expertise
                  </p>
                </div>

                {/* Category Selection */}
                <CategorySelector
                  onCategorySelect={handleCategorySelect}
                  playerProgress={playerProgress}
                  categoryLockouts={categoryLockouts}
                />
              </div>
            )}

            {currentView === 'question' && selectedCategory && (
              <div>
                {/* Header with back button */}
                <div className="flex items-center justify-between mb-8">
                  <button
                    onClick={handleBackToCategories}
                    className="btn-secondary px-4 py-2"
                  >
                    ← Back to Categories
                  </button>
                  <h2 className="game-title text-3xl">Practice Session</h2>
                  <div></div> {/* Spacer */}
                </div>

                {/* Question Card */}
                <QuestionCard
                  category={selectedCategory}
                  onQuestionComplete={handleQuestionComplete}
                  onWildCard={handleWildCard}
                  playerProgress={playerProgress}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
