'use client'

import { useState } from 'react'
import { SKILL_CATEGORIES } from '../../lib/gameConfig'

export default function CategorySelector({ onCategorySelect, playerProgress, categoryLockouts = [] }) {
  const [selectedCategory, setSelectedCategory] = useState(null)

  const handleCategoryClick = (categoryKey) => {
    if (categoryLockouts.includes(categoryKey)) {
      return // Category is locked out
    }
    
    setSelectedCategory(categoryKey)
    onCategorySelect(categoryKey)
  }

  const isCategoryLocked = (categoryKey) => {
    return categoryLockouts.includes(categoryKey)
  }

  const getCategoryXP = (categoryKey) => {
    return playerProgress?.skillPoints[categoryKey] || 0
  }

  const getCategoryStatus = (categoryKey) => {
    if (isCategoryLocked(categoryKey)) {
      return 'locked'
    }
    
    const xp = getCategoryXP(categoryKey)
    if (xp === 0) {
      return 'unexplored'
    } else if (xp < 100) {
      return 'beginner'
    } else if (xp < 500) {
      return 'intermediate'
    } else if (xp < 1000) {
      return 'advanced'
    } else {
      return 'expert'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'locked':
        return 'from-gray-400 to-gray-500'
      case 'unexplored':
        return 'from-gray-200 to-gray-300'
      case 'beginner':
        return 'from-green-200 to-green-300'
      case 'intermediate':
        return 'from-blue-200 to-blue-300'
      case 'advanced':
        return 'from-purple-200 to-purple-300'
      case 'expert':
        return 'from-yellow-200 to-yellow-300'
      default:
        return 'from-gray-200 to-gray-300'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'locked':
        return '🔒'
      case 'unexplored':
        return '❓'
      case 'beginner':
        return '🌱'
      case 'intermediate':
        return '📚'
      case 'advanced':
        return '🚀'
      case 'expert':
        return '🏆'
      default:
        return '❓'
    }
  }

  return (
    <div className="game-board animate-fade-in-up">
      <div className="text-center mb-8">
        <h2 className="game-title text-3xl mb-4">Choose Your Skill Path</h2>
        <p className="text-lg text-gray-600">Select a category to practice and earn XP</p>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Object.entries(SKILL_CATEGORIES).map(([categoryKey, category]) => {
          const status = getCategoryStatus(categoryKey)
          const xp = getCategoryXP(categoryKey)
          const isLocked = isCategoryLocked(categoryKey)
          
          return (
            <div
              key={categoryKey}
              onClick={() => handleCategoryClick(categoryKey)}
              className={`category-card relative cursor-pointer transition-all duration-300 ${
                isLocked 
                  ? 'opacity-50 cursor-not-allowed' 
                  : 'hover:scale-105 hover:shadow-2xl'
              }`}
            >
              {/* Category Background */}
              <div className={`w-full h-32 rounded-2xl bg-gradient-to-br ${getStatusColor(status)} p-6 flex flex-col items-center justify-center relative overflow-hidden`}>
                
                {/* Status Icon */}
                <div className="absolute top-3 right-3 text-2xl">
                  {getStatusIcon(status)}
                </div>
                
                {/* Category Icon */}
                <div className="text-4xl mb-3">
                  {getCategoryIcon(categoryKey)}
                </div>
                
                {/* Category Name */}
                <h3 className="text-lg font-bold text-gray-800 text-center leading-tight">
                  {category.name}
                </h3>
                
                {/* XP Progress */}
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                    <span>XP</span>
                    <span className="font-semibold">{xp}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((xp / 1000) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              
              {/* Lockout Overlay */}
              {isLocked && (
                <div className="absolute inset-0 bg-black bg-opacity-50 rounded-2xl flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-2xl mb-2">🔒</div>
                    <div className="text-sm font-medium">Locked</div>
                    <div className="text-xs opacity-75">Try again later</div>
                  </div>
                </div>
              )}
              
              {/* Selection Indicator */}
              {selectedCategory === categoryKey && !isLocked && (
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-[#F4A261] to-[#E89457] rounded-full flex items-center justify-center text-white text-lg shadow-lg animate-pulse">
                  ✓
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="mt-8 stats-card">
        <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">Progress Legend</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-gradient-to-br from-gray-200 to-gray-300 rounded"></div>
            <span>Unexplored</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-gradient-to-br from-green-200 to-green-300 rounded"></div>
            <span>Beginner (0-99 XP)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-gradient-to-br from-blue-200 to-blue-300 rounded"></div>
            <span>Intermediate (100-499 XP)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-gradient-to-br from-purple-200 to-purple-300 rounded"></div>
            <span>Advanced (500-999 XP)</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function getCategoryIcon(categoryKey) {
  const icons = {
    experienceDesign: '🎨',
    contentCreative: '✍️',
    measurement: '📊',
    presentation: '🎤',
    enterpriseThinking: '🏢',
    crm: '💼',
    media: '📱'
  }
  return icons[categoryKey] || '❓'
}
