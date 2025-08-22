'use client'

import { useState, useEffect } from 'react'

export default function GameBoard({ currentPosition = 0, completedActions = [] }) {
  // Ensure we have valid props with fallbacks
  const safeCurrentPosition = currentPosition || 0
  const safeCompletedActions = completedActions || []
  
  const [boardSpaces, setBoardSpaces] = useState([])
  
  // Action tile positions (every 7 spaces)
  const actionTilePositions = [7, 14, 21, 28, 35, 42]
  
  useEffect(() => {
    // Generate board layout - 48 spaces in a path
    const spaces = []
    let x = 0
    let y = 0
    let direction = 1 // 1 = right, -1 = left
    
    for (let i = 0; i <= 48; i++) {
      const isActionTile = actionTilePositions.includes(i)
      const isCurrentPosition = i === safeCurrentPosition
      const isCompleted = safeCompletedActions.some(action => action.position === i)
      
      spaces.push({
        id: i,
        x,
        y,
        isActionTile,
        isCurrentPosition,
        isCompleted,
        isStart: i === 0,
        isFinish: i === 48
      })
      
      // Move to next position
      if (i < 48) {
        if (direction === 1) {
          x += 1
          if (x >= 8) { // Change direction at right edge
            direction = -1
            y += 1
            x = 7
          }
        } else {
          x -= 1
          if (x < 0) { // Change direction at left edge
            direction = 1
            y += 1
            x = 0
          }
        }
      }
    }
    
    setBoardSpaces(spaces)
  }, [safeCurrentPosition, safeCompletedActions])

  const getSpaceStyle = (space) => {
    let baseClasses = "w-16 h-16 rounded-full border-3 flex items-center justify-center text-sm font-bold transition-all duration-500 relative shadow-lg"
    
    if (space.isCurrentPosition) {
      baseClasses += " bg-gradient-to-br from-[#F4A261] to-[#E89457] border-[#F4A261] text-white scale-125 shadow-2xl ring-4 ring-[#F4A261]/40 animate-pulse-slow"
    } else if (space.isActionTile) {
      baseClasses += " bg-gradient-to-br from-[#7C9885] to-[#6A8A73] border-[#7C9885] text-white shadow-xl hover:scale-110"
    } else if (space.isStart) {
      baseClasses += " bg-gradient-to-br from-[#8B5A3C] to-[#7A4F35] border-[#8B5A3C] text-white shadow-xl"
    } else if (space.isFinish) {
      baseClasses += " bg-gradient-to-br from-[#F4A261] to-[#C73E1D] border-[#F4A261] text-white shadow-xl animate-pulse-slow"
    } else if (space.isCompleted) {
      baseClasses += " bg-gradient-to-br from-gray-200 to-gray-300 border-gray-400 text-gray-600"
    } else {
      baseClasses += " bg-gradient-to-br from-white to-gray-50 border-gray-300 text-gray-600 hover:border-[#7C9885]/50 hover:scale-105"
    }
    
    return baseClasses
  }

  const getSpaceContent = (space) => {
    if (space.isStart) return "🚀"
    if (space.isFinish) return "🏆"
    if (space.isActionTile) {
      // Get category-specific icon based on position
      const categories = [
        { icon: '📚', label: 'Skill Build', color: 'from-blue-100 to-blue-200' },
        { icon: '🤝', label: 'Networking', color: 'from-green-100 to-green-200' },
        { icon: '⭐', label: 'Showcase', color: 'from-yellow-100 to-yellow-200' },
        { icon: '🗺️', label: 'Strategy', color: 'from-purple-100 to-purple-200' },
        { icon: '🔨', label: 'Build', color: 'from-orange-100 to-orange-200' }
      ]
      
      // Map position to category (every 7 spaces)
      const actionTilePositions = [7, 14, 21, 28, 35, 42]
      const index = actionTilePositions.indexOf(space.id)
      const category = categories[index % categories.length]
      
      return (
        <div className="text-center">
          <div className={`w-8 h-8 mx-auto mb-1 rounded-full bg-gradient-to-br ${category.color} opacity-60 flex items-center justify-center text-sm`}>
            {category.icon}
          </div>
          <div className="text-xs text-gray-600 font-medium">{category.label}</div>
        </div>
      )
    }
    
    // Regular path tiles - show subtle dot indicator
    return (
      <div className="text-center">
        <div className="w-2 h-2 mx-auto mb-1 rounded-full bg-gray-400 opacity-50"></div>
        <div className="text-xs text-gray-500 font-light">{space.id}</div>
      </div>
    )
  }

  const getActionTileIcon = (position) => {
    const actionTypes = ['skill', 'network', 'showcase', 'strategy', 'build']
    const index = actionTilePositions.indexOf(position)
    if (index >= 0 && index < actionTypes.length) {
      const icons = ['📚', '🤝', '⭐', '🗺️', '🔨']
      return icons[index]
    }
    return '⚡'
  }

  if (boardSpaces.length === 0) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4F7942] mx-auto mb-4"></div>
          <p className="text-gray-600">Loading game board...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="game-board animate-fade-in-up">
      {/* Header with Enhanced Progress */}
      <div className="text-center mb-8">
        <h2 className="game-title text-3xl mb-6">Professional Development Journey</h2>
        
        {/* Enhanced Progress Bar */}
        <div className="relative mb-4">
          <div className="progress-bar h-6">
            <div
              className="progress-fill transition-all duration-1000 ease-out"
              style={{ width: `${(safeCurrentPosition / 48) * 100}%` }}
            ></div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-bold text-sm drop-shadow-lg">
              {safeCurrentPosition} / 48 spaces
            </span>
          </div>
        </div>
        
        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
          <div className="stats-card p-3">
            <div className="text-2xl font-bold text-[#7C9885]">{Math.round((safeCurrentPosition / 48) * 100)}%</div>
            <div className="text-xs text-gray-600">Complete</div>
          </div>
          <div className="stats-card p-3">
            <div className="text-2xl font-bold text-[#F4A261]">{safeCompletedActions.length}</div>
            <div className="text-xs text-gray-600">Actions</div>
          </div>
          <div className="stats-card p-3">
            <div className="text-2xl font-bold text-[#8B5A3C]">{48 - safeCurrentPosition}</div>
            <div className="text-xs text-gray-600">Remaining</div>
          </div>
        </div>
      </div>

      {/* Enhanced SVG Game Board */}
      <div className="relative bg-gradient-to-br from-[#FAF8F5] to-[#F0EDE8] rounded-3xl p-8 mb-6 shadow-2xl overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#7C9885" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>

        {/* Game Board Grid */}
        <div className="relative">
          <div className="grid grid-cols-8 gap-3">
            {boardSpaces.map((space) => (
                          <div
              key={space.id}
              className={`relative ${getSpaceStyle(space)} hover-lift group`}
              style={{
                gridColumn: space.x + 1,
                gridRow: space.y + 1
              }}
            >
                {/* Space Background Gradient */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/50 to-transparent"></div>
                
                {/* Space Content */}
                <div className="relative z-10 flex items-center justify-center">
                  {getSpaceContent(space)}
                </div>
                
                {/* Enhanced Action Tile Indicator */}
                {space.isActionTile && (
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-[#F4A261] to-[#E89457] rounded-full flex items-center justify-center text-sm shadow-lg animate-pulse-slow group-hover:scale-110 transition-transform">
                    {getActionTileIcon(space.id)}
                  </div>
                )}
                
                {/* Enhanced Completion Indicator */}
                {space.isCompleted && !space.isCurrentPosition && (
                  <div className="absolute -top-2 -left-2 w-8 h-8 bg-gradient-to-br from-[#7C9885] to-[#6A8A73] rounded-full flex items-center justify-center text-sm text-white shadow-lg">
                    ✓
                  </div>
                )}

                {/* Current Position Glow Effect */}
                {space.isCurrentPosition && (
                  <div className="absolute inset-0 rounded-full bg-[#F4A261] opacity-30 animate-ping"></div>
                )}

                {/* Character Avatar on Current Position */}
                {space.isCurrentPosition && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="w-6 h-6 bg-gradient-to-br from-[#7C9885] to-[#4A5D23] rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg animate-bounce-in">
                      👤
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-4 left-4 w-8 h-8 text-[#7C9885] opacity-20">🌿</div>
        <div className="absolute top-4 right-4 w-8 h-8 text-[#F4A261] opacity-20">⭐</div>
        <div className="absolute bottom-4 left-4 w-8 h-8 text-[#8B5A3C] opacity-20">🏆</div>
        <div className="absolute bottom-4 right-4 w-8 h-8 text-[#C73E1D] opacity-20">🎯</div>
      </div>

      {/* Enhanced Legend */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="leaderboard-card p-3 text-center">
          <div className="w-6 h-6 bg-gradient-to-br from-[#8B5A3C] to-[#7A4F35] rounded-full mx-auto mb-2"></div>
          <span className="text-sm font-medium">Start</span>
        </div>
        <div className="leaderboard-card p-3 text-center">
          <div className="w-6 h-6 bg-gradient-to-br from-[#7C9885] to-[#6A8A73] rounded-full mx-auto mb-2"></div>
          <span className="text-sm font-medium">Action Tile</span>
        </div>
        <div className="leaderboard-card p-3 text-center">
          <div className="w-6 h-6 bg-gradient-to-br from-[#F4A261] to-[#E89457] rounded-full mx-auto mb-2"></div>
          <span className="text-sm font-medium">Current</span>
        </div>
        <div className="leaderboard-card p-3 text-center">
          <div className="w-6 h-6 bg-gradient-to-br from-[#F4A261] to-[#C73E1D] rounded-full mx-auto mb-2"></div>
          <span className="text-sm font-medium">Finish</span>
        </div>
      </div>

      {/* Enhanced Action Tiles Info */}
      <div className="stats-card p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Action Categories</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="action-tile text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full mx-auto mb-2 flex items-center justify-center text-lg shadow-lg">
              📚
            </div>
            <span className="text-sm font-medium">Skill Build</span>
          </div>
          <div className="action-tile text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 rounded-full mx-auto mb-2 flex items-center justify-center text-lg shadow-lg">
              🤝
            </div>
            <span className="text-sm font-medium">Networking</span>
          </div>
          <div className="action-tile text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-full mx-auto mb-2 flex items-center justify-center text-lg shadow-lg">
              ⭐
            </div>
            <span className="text-sm font-medium">Showcase</span>
          </div>
          <div className="action-tile text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full mx-auto mb-2 flex items-center justify-center text-lg shadow-lg">
              🗺️
            </div>
            <span className="text-sm font-medium">Strategy</span>
          </div>
          <div className="action-tile text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full mx-auto mb-2 flex items-center justify-center text-lg shadow-lg">
              🔨
            </div>
            <span className="text-sm font-medium">Build</span>
          </div>
        </div>
      </div>
    </div>
  )
}
