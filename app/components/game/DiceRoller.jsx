'use client'

import { useState } from 'react'

export default function DiceRoller({ onRoll }) {
  const [isRolling, setIsRolling] = useState(false)
  const [lastRoll, setLastRoll] = useState(null)
  const [rollCount, setRollCount] = useState(0)

  const diceOutcomes = {
    advance: {
      probability: 0.4,
      movement: [2, 3, 4], // Random between 2-4 spaces
      description: "Move forward and potentially land on Action tile",
      icon: "🚀",
      color: "bg-green-500"
    },
    reflect: {
      probability: 0.3, 
      movement: 1,
      description: "Move 1 space + answer reflection question",
      bonus: "50% chance next roll is Advance",
      icon: "🤔",
      color: "bg-blue-500"
    },
    project: {
      probability: 0.3,
      movement: 1, 
      description: "Move 1 space + set a goal",
      bonus: "50% chance next roll is Advance",
      icon: "🎯",
      color: "bg-purple-500"
    }
  }

  const rollDice = () => {
    if (isRolling) return
    
    setIsRolling(true)
    setRollCount(prev => prev + 1)
    
    // Simulate dice rolling animation
    setTimeout(() => {
      const result = determineRollOutcome()
      setLastRoll(result)
      
      // Call the parent handler with roll type and movement
      onRoll(result.type, result.movement)
      
      setIsRolling(false)
    }, 1000)
  }

  const determineRollOutcome = () => {
    const random = Math.random()
    
    if (random < diceOutcomes.advance.probability) {
      const movement = diceOutcomes.advance.movement[Math.floor(Math.random() * diceOutcomes.advance.movement.length)]
      return {
        type: 'advance',
        movement,
        ...diceOutcomes.advance
      }
    } else if (random < diceOutcomes.advance.probability + diceOutcomes.reflect.probability) {
      return {
        type: 'reflect',
        movement: diceOutcomes.reflect.movement,
        ...diceOutcomes.reflect
      }
    } else {
      return {
        type: 'project',
        movement: diceOutcomes.project.movement,
        ...diceOutcomes.project
      }
    }
  }

  const getDiceIcon = () => {
    if (isRolling) {
      return "🎲"
    }
    return "🎲"
  }

  const getRollButtonText = () => {
    if (isRolling) {
      return "Rolling..."
    }
    return "Roll Dice"
  }

  return (
    <div className="game-board animate-fade-in-up">
      <div className="text-center">
        <h3 className="game-title text-2xl mb-6">Roll the Dice</h3>
        
        {/* Enhanced 3D Dice Display */}
        <div className="mb-8">
          <div className="relative inline-block">
            {/* 3D Dice Container */}
            <div className={`dice w-24 h-24 mx-auto mb-6 text-6xl flex items-center justify-center ${
              isRolling ? 'animate-spin' : ''
            }`}>
              {getDiceIcon()}
            </div>
            
            {/* Glow Effect */}
            <div className={`absolute inset-0 rounded-2xl transition-all duration-500 ${
              isRolling ? 'bg-[#F4A261] opacity-20 animate-ping' : ''
            }`}></div>
          </div>
          
          <button
            onClick={rollDice}
            disabled={isRolling}
            className={`btn-primary text-xl px-12 py-5 ${
              isRolling 
                ? 'opacity-50 cursor-not-allowed transform-none' 
                : ''
            }`}
          >
            {isRolling ? (
              <div className="flex items-center justify-center space-x-3">
                <div className="loading-spinner w-6 h-6"></div>
                <span>Rolling...</span>
              </div>
            ) : (
              '🎲 Roll Dice'
            )}
          </button>
        </div>

        {/* Enhanced Roll Statistics */}
        <div className="mb-8">
          <div className="stats-card p-4 mb-4">
            <div className="text-lg font-bold text-[#7C9885] mb-2">Roll #{rollCount}</div>
            <div className="text-sm text-gray-600">Professional Development Journey</div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="leaderboard-card p-4 text-center">
              <div className="text-2xl mb-2">🚀</div>
              <div className="font-bold text-[#7C9885]">Advance</div>
              <div className="text-sm text-gray-600">40% chance</div>
            </div>
            <div className="leaderboard-card p-4 text-center">
              <div className="text-2xl mb-2">🤔</div>
              <div className="font-bold text-[#F4A261]">Reflect</div>
              <div className="text-sm text-gray-600">30% chance</div>
            </div>
            <div className="leaderboard-card p-4 text-center">
              <div className="text-2xl mb-2">🎯</div>
              <div className="font-bold text-[#8B5A3C]">Project</div>
              <div className="text-sm text-gray-600">30% chance</div>
            </div>
          </div>
        </div>

        {/* Enhanced Last Roll Result */}
        {lastRoll && (
          <div className="stats-card p-6 mb-8 animate-bounce-in">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#F4A261] to-[#E89457] flex items-center justify-center text-2xl shadow-lg">
                {lastRoll.icon}
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-gray-800 capitalize">{lastRoll.type}</div>
                <div className="text-sm text-gray-600">Roll Result</div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-[#FAF8F5] to-[#F0EDE8] rounded-xl p-4 mb-4">
              <div className="text-gray-700 mb-3">{lastRoll.description}</div>
              <div className="text-2xl font-bold text-[#7C9885]">
                Move {lastRoll.movement} space{lastRoll.movement > 1 ? 's' : ''}
              </div>
              {lastRoll.bonus && (
                <div className="text-sm text-[#F4A261] mt-2 font-medium">{lastRoll.bonus}</div>
              )}
            </div>
          </div>
        )}

        {/* Enhanced Dice Outcome Info */}
        <div className="stats-card p-6">
          <h4 className="text-xl font-bold text-gray-800 mb-4 text-center">Dice Outcomes</h4>
          <div className="space-y-4">
            <div className="action-tile p-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#7C9885] to-[#6A8A73] rounded-full flex items-center justify-center text-white text-xl">
                  🚀
                </div>
                <div className="text-left flex-1">
                  <div className="font-bold text-gray-800">Advance</div>
                  <div className="text-sm text-gray-600">Move 2-4 spaces forward with momentum</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-[#7C9885]">40%</div>
                </div>
              </div>
            </div>
            
            <div className="action-tile p-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#F4A261] to-[#E89457] rounded-full flex items-center justify-center text-white text-xl">
                  🤔
                </div>
                <div className="text-left flex-1">
                  <div className="font-bold text-gray-800">Reflect</div>
                  <div className="text-sm text-gray-600">Move 1 space + answer reflection question</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-[#F4A261]">30%</div>
                </div>
              </div>
            </div>
            
            <div className="action-tile p-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#8B5A3C] to-[#7A4F35] rounded-full flex items-center justify-center text-white text-xl">
                  🎯
                </div>
                <div className="text-left flex-1">
                  <div className="font-bold text-gray-800">Project</div>
                  <div className="text-sm text-gray-600">Move 1 space + set a strategic goal</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-[#8B5A3C]">30%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
