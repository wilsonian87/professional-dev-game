'use client'

import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAF8F5] to-[#F0EDE8] flex items-center justify-center page-transition">
      <div className="text-center p-8 max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="mb-12 animate-fade-in-up">
          <div className="mb-8">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#7C9885] to-[#F4A261] flex items-center justify-center text-white text-4xl font-bold shadow-2xl">
              🎮
            </div>
            <h1 className="game-title text-6xl mb-6">
              Professional Development Game
            </h1>
            <p className="text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Level up your skills through gamified learning in a world of professional growth and achievement
            </p>
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 animate-slide-in-right">
          <div className="card p-6 text-center hover-lift">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#7C9885] to-[#8B5A3C] flex items-center justify-center text-white text-2xl">
              🎯
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Skill Building</h3>
            <p className="text-gray-600">Develop leadership, communication, analytics, and more through interactive challenges</p>
          </div>
          
          <div className="card p-6 text-center hover-lift">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#F4A261] to-[#C73E1D] flex items-center justify-center text-white text-2xl">
              🎲
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Strategic Gameplay</h3>
            <p className="text-gray-600">Roll dice, make choices, and navigate a 48-space board of opportunities</p>
          </div>
          
          <div className="card p-6 text-center hover-lift">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#4A5D23] to-[#7C9885] flex items-center justify-center text-white text-2xl">
              🏆
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Achievement Tracking</h3>
            <p className="text-gray-600">Track progress, compete on leaderboards, and earn baseball card achievements</p>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="space-y-6 animate-bounce-in">
          <Link href="/character-creation">
            <button className="btn-primary text-xl px-16 py-5 w-full md:w-auto">
              🚀 Start New Game
            </button>
          </Link>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link href="/leaderboard">
              <button className="btn-secondary text-lg px-12 py-4 w-full md:w-auto">
                🏆 View Leaderboard
              </button>
            </Link>
            
            <Link href="/test">
              <button className="btn-accent text-lg px-12 py-4 w-full md:w-auto">
                🧪 Test Mode
              </button>
            </Link>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-16 text-center text-gray-500 animate-fade-in-up">
          <p className="text-sm">
            Built with Next.js • Styled with Tailwind CSS • Enhanced with Stardew Valley magic ✨
          </p>
        </div>
      </div>
    </div>
  )
}
