'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { GameStorage } from '../lib/storage'

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState([])
  const [sortField, setSortField] = useState('total_skill_points')
  const [sortDirection, setSortDirection] = useState('desc')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load leaderboard data from localStorage
    if (typeof window !== 'undefined') {
      try {
        const data = GameStorage.getLeaderboard()
        setLeaderboard(data)
        setLoading(false)
      } catch (error) {
        console.error('Failed to load leaderboard:', error)
        setLeaderboard([])
        setLoading(false)
      }
    }
  }, [])

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('desc')
    }
  }

  const sortedData = [...leaderboard].sort((a, b) => {
    const aVal = a[sortField]
    const bVal = b[sortField]
    
    if (sortDirection === 'asc') {
      return aVal > bVal ? 1 : -1
    }
    return aVal < bVal ? 1 : -1
  })

  const getSortIcon = (field) => {
    if (sortField !== field) return '↕️'
    return sortDirection === 'asc' ? '↑' : '↓'
  }

  const clearAllData = () => {
    if (confirm('Are you sure you want to clear all game data? This cannot be undone.')) {
      try {
        GameStorage.clearAllData()
        setLeaderboard([])
        alert('All game data cleared successfully.')
      } catch (error) {
        console.error('Failed to clear data:', error)
        alert('Failed to clear data. Please try again.')
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner w-16 h-16 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600">Loading leaderboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-8 px-4 page-transition">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="game-title mb-6 text-5xl">🏆 Leaderboard</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Top performers in the Professional Development Game - where skills meet strategy
          </p>
          
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <Link href="/">
              <button className="btn-primary">
                🏠 Home
              </button>
            </Link>
            
            <Link href="/character-creation">
              <button className="btn-secondary">
                🎮 New Game
              </button>
            </Link>
            
            <button
              onClick={clearAllData}
              className="px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg font-semibold"
            >
              🗑️ Clear All Data
            </button>
          </div>
        </div>

        {/* Leaderboard Table */}
        <div className="card overflow-hidden animate-slide-in-right">
          {leaderboard.length === 0 ? (
            <div className="p-16 text-center">
              <div className="text-8xl mb-6 animate-bounce-in">📊</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">No Games Completed Yet</h3>
              <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
                Complete a game to see your ranking on the leaderboard and compete with others!
              </p>
              <Link href="/character-creation">
                <button className="btn-primary text-lg px-8 py-4">
                  🎮 Start Your First Game
                </button>
              </Link>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-[#7C9885] to-[#8B5A3C] text-white">
                    <tr>
                      <th className="px-8 py-6 text-left">
                        <button
                          onClick={() => handleSort('player_name')}
                          className="flex items-center space-x-3 hover:bg-white/20 px-3 py-2 rounded-lg transition-all duration-300 font-semibold"
                        >
                          <span>Player</span>
                          <span className="text-lg">{getSortIcon('player_name')}</span>
                        </button>
                      </th>
                      <th className="px-8 py-6 text-left">
                        <button
                          onClick={() => handleSort('total_skill_points')}
                          className="flex items-center space-x-3 hover:bg-white/20 px-3 py-2 rounded-lg transition-all duration-300 font-semibold"
                        >
                          <span>Skill Points</span>
                          <span className="text-lg">{getSortIcon('total_skill_points')}</span>
                        </button>
                      </th>
                      <th className="px-8 py-6 text-left">
                        <button
                          onClick={() => handleSort('total_rolls')}
                          className="flex items-center space-x-3 hover:bg-white/20 px-3 py-2 rounded-lg transition-all duration-300 font-semibold"
                        >
                          <span>Total Rolls</span>
                          <span className="text-lg">{getSortIcon('total_rolls')}</span>
                        </button>
                      </th>
                      <th className="px-8 py-6 text-left">
                        <span>Actions</span>
                      </th>
                      <th className="px-8 py-6 text-left">
                        <span>Completed</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedData.map((entry, index) => (
                      <tr 
                        key={entry.id} 
                        className={`${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-gray-100 transition-all duration-300 hover:scale-[1.01]`}
                      >
                        <td className="px-8 py-6">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-[#F4A261] to-[#C73E1D] rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                              {index + 1}
                            </div>
                            <div>
                              <div className="font-bold text-lg text-gray-800">{entry.player_name}</div>
                              <div className="text-sm text-gray-600">{entry.character_class}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="stats-number text-green-600">
                            {entry.total_skill_points}
                          </div>
                          <div className="text-sm text-gray-600">skill points</div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="text-2xl font-bold text-[#8B5A3C]">
                            {entry.total_rolls}
                          </div>
                          <div className="text-sm text-gray-600">rolls</div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="text-sm text-gray-600">
                            {entry.completed_actions?.length || 0} completed
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="text-sm text-gray-600">
                            {new Date(entry.completed_at).toLocaleDateString()}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Summary Stats */}
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-8 py-6 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-2xl font-bold text-[#7C9885]">{leaderboard.length}</div>
                    <div className="text-sm text-gray-600">Total Games</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[#F4A261]">
                      {Math.round(leaderboard.reduce((sum, entry) => sum + entry.total_skill_points, 0) / leaderboard.length)}
                    </div>
                    <div className="text-sm text-gray-600">Average Skill Points</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[#8B5A3C]">
                      {Math.round(leaderboard.reduce((sum, entry) => sum + entry.total_rolls, 0) / leaderboard.length)}
                    </div>
                    <div className="text-sm text-gray-600">Average Rolls</div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
