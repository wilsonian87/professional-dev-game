'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { GameStorage } from '../../lib/storage'
import { PDFExport } from '../../lib/pdfExport'

export default function WinModal({ gameSession, playerData, onClose }) {
  const [isExporting, setIsExporting] = useState(false)
  const [exportSuccess, setExportSuccess] = useState(false)
  const [exportError, setExportError] = useState(null)
  const router = useRouter()

  const handleExportCard = async () => {
    setIsExporting(true)
    setExportError(null)
    
    try {
      await PDFExport.downloadBaseballCard(playerData, gameSession)
      setExportSuccess(true)
      
      // Auto-hide success message after 3 seconds
      setTimeout(() => setExportSuccess(false), 3000)
    } catch (error) {
      console.error('Export failed:', error)
      setExportError(error.message)
      
      // Auto-hide error message after 5 seconds
      setTimeout(() => setExportError(null), 5000)
    } finally {
      setIsExporting(false)
    }
  }

  const handlePlayAgain = () => {
    // Clear current game session but keep player data
    try {
      GameStorage.clearGameSession()
      router.push('/character-creation')
    } catch (error) {
      console.error('Failed to start new game:', error)
      alert('Failed to start new game. Please refresh the page.')
    }
  }

  const handleViewLeaderboard = () => {
    router.push('/leaderboard')
  }

  const handleContinuePlaying = () => {
    onClose()
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        {/* Success/Error Messages */}
        {exportSuccess && (
          <div className="message-success animate-bounce-in">
            ✅ Baseball card exported successfully!
          </div>
        )}
        
        {exportError && (
          <div className="message-error animate-bounce-in">
            ❌ {exportError}
          </div>
        )}

        {/* Main Content */}
        <div className="text-8xl mb-6 animate-bounce-in">🏆</div>
        <h2 className="text-3xl font-bold text-gray-800 mb-3">
          Congratulations!
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          You've completed your professional development journey!
        </p>
        
        {/* Game Stats */}
        <div className="stats-card mb-8">
          <div className="grid grid-cols-2 gap-6 text-center">
            <div>
              <p className="font-semibold text-gray-700 mb-2">Total Skill Points</p>
              <p className="stats-number text-green-600">{gameSession.total_skill_points}</p>
            </div>
            <div>
              <p className="font-semibold text-gray-700 mb-2">Total Rolls</p>
              <p className="stats-number text-blue-600">{gameSession.total_rolls}</p>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="grid grid-cols-2 gap-6 text-center">
              <div>
                <p className="text-sm text-gray-600 mb-1">Actions Completed</p>
                <p className="text-2xl font-bold text-[#7C9885]">{gameSession.completed_actions?.length || 0}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Completion Date</p>
                <p className="text-lg font-semibold text-[#8B5A3C]">{new Date(gameSession.completed_at).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <button
            onClick={handleExportCard}
            disabled={isExporting}
            className="btn-primary w-full py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isExporting ? (
              <div className="flex items-center justify-center space-x-3">
                <div className="loading-spinner w-6 h-6"></div>
                <span>Generating...</span>
              </div>
            ) : (
              '📄 Export Baseball Card'
            )}
          </button>
          
          <button
            onClick={handleViewLeaderboard}
            className="btn-secondary w-full py-4 text-lg"
          >
            🏆 View Leaderboard
          </button>
          
          <button
            onClick={handleContinuePlaying}
            className="w-full bg-gray-600 hover:bg-gray-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg text-lg"
          >
            🎮 Continue Playing
          </button>
          
          <button
            onClick={handlePlayAgain}
            className="btn-accent w-full py-4 text-lg"
          >
            🚀 Start New Game
          </button>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors duration-300 hover:scale-110"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}
