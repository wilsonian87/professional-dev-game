'use client'

import { useState, useEffect } from 'react'
import { RPGStorage } from '../../lib/rpgStorage'

export default function PlayerStats() {
  const [playerStats, setPlayerStats] = useState(null)
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    loadPlayerStats()
    
    // Refresh stats every 5 seconds
    const interval = setInterval(loadPlayerStats, 5000)
    return () => clearInterval(interval)
  }, [])

  const loadPlayerStats = () => {
    const stats = RPGStorage.getPlayerStats()
    setPlayerStats(stats)
  }

  if (!playerStats) {
    return (
      <div className="stats-card p-6 text-center">
        <div className="text-lg text-gray-600">Loading player stats...</div>
      </div>
    )
  }

  const getLevel = (xp) => {
    if (xp < 100) return { level: 1, name: 'Novice', color: 'from-green-200 to-green-300' }
    if (xp < 500) return { level: 2, name: 'Apprentice', color: 'from-blue-200 to-blue-300' }
    if (xp < 1000) return { level: 3, name: 'Journeyman', color: 'from-purple-200 to-purple-300' }
    if (xp < 2500) return { level: 4, name: 'Expert', color: 'from-yellow-200 to-yellow-300' }
    if (xp < 4000) return { level: 5, name: 'Master', color: 'from-red-200 to-red-300' }
    return { level: 6, name: 'Grandmaster', color: 'from-indigo-200 to-indigo-300' }
  }

  const getNextLevelXP = (xp) => {
    if (xp < 100) return 100
    if (xp < 500) return 500
    if (xp < 1000) return 1000
    if (xp < 2500) return 2500
    if (xp < 4000) return 4000
    return null
  }

  const levelInfo = getLevel(playerStats.totalXP)
  const nextLevelXP = getNextLevelXP(playerStats.totalXP)
  const progressToNext = nextLevelXP ? (playerStats.totalXP / nextLevelXP) * 100 : 100

  return (
    <div className="stats-card p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-800">Player Stats</h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-[#7C9885] hover:text-[#6A8A73] transition-colors"
        >
          {isExpanded ? '−' : '+'}
        </button>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {/* Total XP */}
        <div className="text-center">
          <div className="text-2xl font-bold text-[#7C9885]">{playerStats.totalXP}</div>
          <div className="text-xs text-gray-600">Total XP</div>
        </div>

        {/* Level */}
        <div className="text-center">
          <div className="text-2xl font-bold text-[#F4A261]">{levelInfo.level}</div>
          <div className="text-xs text-gray-600">Level</div>
        </div>

        {/* Accuracy */}
        <div className="text-center">
          <div className="text-2xl font-bold text-[#8B5A3C]">{playerStats.accuracy}</div>
          <div className="text-xs text-gray-600">Accuracy</div>
        </div>

        {/* Questions */}
        <div className="text-center">
          <div className="text-2xl font-bold text-[#4A5D23]">{playerStats.completedQuestions}</div>
          <div className="text-xs text-gray-600">Questions</div>
        </div>
      </div>

      {/* Level Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">{levelInfo.name}</span>
          {nextLevelXP && (
            <span className="text-sm text-gray-500">{playerStats.totalXP} / {nextLevelXP} XP</span>
          )}
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className={`h-3 rounded-full bg-gradient-to-r ${levelInfo.color} transition-all duration-1000`}
            style={{ width: `${progressToNext}%` }}
          ></div>
        </div>
        
        {nextLevelXP && (
          <div className="text-xs text-gray-500 mt-1 text-center">
            {nextLevelXP - playerStats.totalXP} XP to next level
          </div>
        )}
      </div>

      {/* XP Buff Status */}
      {playerStats.currentXPBuff !== 'None' && (
        <div className="bg-gradient-to-r from-[#F4A261]/20 to-[#E89457]/20 rounded-xl p-4 mb-6 text-center">
          <div className="text-lg font-bold text-[#F4A261] mb-1">XP Buff Active!</div>
          <div className="text-sm text-gray-600">
            Next question will earn {playerStats.currentXPBuff} bonus XP
          </div>
        </div>
      )}

      {/* Expanded Stats */}
      {isExpanded && (
        <div className="border-t pt-6 space-y-4">
          {/* Detailed Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-lg font-bold text-gray-700">{playerStats.correctAnswers}</div>
              <div className="text-xs text-gray-600">Correct Answers</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-gray-700">{playerStats.unlockedSkills}</div>
              <div className="text-xs text-gray-600">Skills Unlocked</div>
            </div>
          </div>

          {/* Achievement Progress */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-gray-700">Achievement Progress</h4>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600">First Question</span>
                <div className={`w-3 h-3 rounded-full ${playerStats.completedQuestions > 0 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600">100 XP</span>
                <div className={`w-3 h-3 rounded-full ${playerStats.totalXP >= 100 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600">500 XP</span>
                <div className={`w-3 h-3 rounded-full ${playerStats.totalXP >= 500 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600">1000 XP</span>
                <div className={`w-3 h-3 rounded-full ${playerStats.totalXP >= 1000 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600">Perfect Score</span>
                <div className={`w-3 h-3 rounded-full ${playerStats.accuracy === '100.0%' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex space-x-2">
            <button
              onClick={() => {
                RPGStorage.clearAllData()
                loadPlayerStats()
              }}
              className="btn-secondary text-xs px-3 py-2"
            >
              Reset Progress
            </button>
            <button
              onClick={() => {
                RPGStorage.clearCategoryLockouts()
                loadPlayerStats()
              }}
              className="btn-secondary text-xs px-3 py-2"
            >
              Clear Lockouts
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
