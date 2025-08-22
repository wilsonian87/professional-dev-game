'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { GameStorage } from '../lib/storage'
import { CHARACTER_CLASSES, SKILL_ATTRIBUTES, SKILL_NAMES, GAME_CONFIG } from '../data/gameConfig'
import { Player, SkillAttribute } from '../types/game'

export default function CharacterCreation() {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const [formData, setFormData] = useState({
    name: '',
    character_class: 'STRATEGIST' as keyof typeof CHARACTER_CLASSES,
    avatar_url: ''
  })
  
  const [skills, setSkills] = useState({
    leadership: 1,
    communication: 1,
    analytics: 1,
    creativity: 1,
    strategy: 1,
    technical: 1
  })
  
  const [remainingPoints, setRemainingPoints] = useState(GAME_CONFIG.STARTING_SKILL_POINTS - 6)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSkillChange = (attribute: SkillAttribute, change: number) => {
    const newValue = skills[attribute] + change
    const currentTotal = Object.values(skills).reduce((sum, val) => sum + val, 0)
    const newTotal = currentTotal - skills[attribute] + newValue
    
    if (newValue >= GAME_CONFIG.MIN_SKILL_VALUE && 
        newValue <= GAME_CONFIG.MAX_SKILL_VALUE &&
        newTotal <= GAME_CONFIG.STARTING_SKILL_POINTS) {
      
      setSkills(prev => ({ ...prev, [attribute]: newValue }))
      setRemainingPoints(GAME_CONFIG.STARTING_SKILL_POINTS - newTotal)
    }
  }

  const handleAvatarUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      try {
        const reader = new FileReader()
        reader.onload = (e) => {
          const result = e.target?.result as string
          setFormData(prev => ({ ...prev, avatar_url: result }))
        }
        reader.readAsDataURL(file)
      } catch (error) {
        console.error('Avatar upload error:', error)
        setError('Failed to upload avatar. Please try again.')
      }
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name.trim()) {
      setError('Please enter your name')
      return
    }
    
    if (remainingPoints !== 0) {
      setError('Please allocate all skill points')
      return
    }
    
    setIsSubmitting(true)
    setError('')
    
    try {
      // Apply character class bonuses
      const classBonuses = CHARACTER_CLASSES[formData.character_class].startingBonus
      const finalSkills = { ...skills }
      
      Object.entries(classBonuses).forEach(([skill, bonus]) => {
        finalSkills[skill as SkillAttribute] += bonus
      })
      
      const playerData: Player = {
        id: crypto.randomUUID(),
        name: formData.name.trim(),
        avatar_url: formData.avatar_url,
        character_class: formData.character_class,
        skills: finalSkills,
        created_at: new Date().toISOString()
      }
      
      GameStorage.savePlayer(playerData)
      
      // Create initial game session
      const gameSession = {
        id: crypto.randomUUID(),
        player_id: playerData.id,
        current_position: 0,
        total_rolls: 0,
        total_skill_points: 0,
        completed_actions: [],
        game_state: {
          last_roll_type: 'advance',
          next_roll_modifier: null,
          pending_choices: []
        },
        completed_at: null,
        created_at: new Date().toISOString()
      }
      
      GameStorage.saveGameSession(gameSession)
      
      router.push('/game')
    } catch (error) {
      console.error('Character creation error:', error)
      setError('Failed to create character. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const getSkillDisplayValue = (attribute: SkillAttribute) => {
    const baseValue = skills[attribute]
    const classBonus = CHARACTER_CLASSES[formData.character_class].startingBonus[attribute] || 0
    return baseValue + classBonus
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-8 px-4 page-transition">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="game-title mb-6 text-5xl">Create Your Character</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Build your professional development journey with a character that reflects your unique strengths and aspirations</p>
        </div>

        <form onSubmit={handleSubmit} className="card p-8 md:p-10 animate-slide-in-right">
          {/* Name Input */}
          <div className="mb-8">
            <label htmlFor="name" className="block text-lg font-semibold text-gray-800 mb-3">
              Character Name
            </label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="form-input text-lg"
              placeholder="Enter your name"
              maxLength={30}
            />
          </div>

          {/* Character Class Selection */}
          <div className="mb-8">
            <label className="block text-lg font-semibold text-gray-800 mb-4">
              Choose Your Class
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(CHARACTER_CLASSES).map(([key, charClass]) => (
                <div
                  key={key}
                  className={`class-card hover-lift ${
                    formData.character_class === key ? 'selected' : ''
                  }`}
                  onClick={() => setFormData(prev => ({ ...prev, character_class: key as keyof typeof CHARACTER_CLASSES }))}
                >
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#7C9885] to-[#F4A261] flex items-center justify-center text-white text-2xl font-bold">
                      {charClass.name.charAt(0)}
                    </div>
                    <h3 className="font-bold text-xl text-gray-800 mb-2">{charClass.name}</h3>
                    <p className="text-gray-600 mb-3">{charClass.description}</p>
                    <div className="text-sm text-[#7C9885] font-medium">
                      Starting bonuses: {Object.entries(charClass.startingBonus).map(([skill, bonus]) => 
                        `${SKILL_NAMES[skill as SkillAttribute]} +${bonus}`
                      ).join(', ')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Avatar Upload */}
          <div className="mb-8">
            <label className="block text-lg font-semibold text-gray-800 mb-3">
              Avatar (Optional)
            </label>
            <div className="flex items-center space-x-6">
              {formData.avatar_url && (
                <div className="relative group">
                  <img
                    src={formData.avatar_url}
                    alt="Avatar preview"
                    className="w-20 h-20 rounded-full object-cover border-4 border-[#7C9885] shadow-lg transition-transform group-hover:scale-110"
                  />
                  <div className="absolute inset-0 rounded-full bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                    <span className="text-white opacity-0 group-hover:opacity-100 font-medium">Change</span>
                  </div>
                </div>
              )}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="avatar-upload font-medium"
              >
                {formData.avatar_url ? 'Change Avatar' : 'Upload Photo'}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
              />
            </div>
          </div>

          {/* Skill Point Allocation */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-6">
              <label className="block text-lg font-semibold text-gray-800">
                Allocate Skill Points
              </label>
              <div className="text-lg">
                <span className="text-gray-600">Remaining: </span>
                <span className={`font-bold ${remainingPoints === 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {remainingPoints}
                </span>
                <span className="text-gray-600"> / {GAME_CONFIG.STARTING_SKILL_POINTS}</span>
              </div>
            </div>
            
            <div className="space-y-4">
              {Object.entries(SKILL_ATTRIBUTES).map(([, attribute]) => (
                <div key={attribute} className="stats-card">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex-1">
                      <span className="font-semibold text-lg text-gray-800">{SKILL_NAMES[attribute]}</span>
                      {CHARACTER_CLASSES[formData.character_class].startingBonus[attribute] && (
                        <span className="ml-3 text-sm text-[#7C9885] font-medium bg-[#7C9885]/10 px-2 py-1 rounded-full">
                          +{CHARACTER_CLASSES[formData.character_class].startingBonus[attribute]} bonus
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-3">
                      <button
                        type="button"
                        onClick={() => handleSkillChange(attribute, -1)}
                        disabled={skills[attribute] <= GAME_CONFIG.MIN_SKILL_VALUE}
                        className="w-10 h-10 rounded-full bg-[#7C9885] text-white flex items-center justify-center hover:bg-[#6A8A73] disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-110 disabled:transform-none"
                      >
                        -
                      </button>
                      <span className="w-16 text-center font-bold text-2xl text-[#7C9885]">
                        {getSkillDisplayValue(attribute)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleSkillChange(attribute, 1)}
                        disabled={skills[attribute] >= GAME_CONFIG.MAX_SKILL_VALUE || remainingPoints <= 0}
                        className="w-10 h-10 rounded-full bg-[#7C9885] text-white flex items-center justify-center hover:bg-[#6A8A73] disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-110 disabled:transform-none"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  
                  {/* Skill Bar */}
                  <div className="skill-bar">
                    <div 
                      className="skill-fill" 
                      style={{ width: `${(getSkillDisplayValue(attribute) / 5) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <div className="mb-6 message-error animate-bounce-in">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              disabled={isSubmitting || remainingPoints !== 0 || !formData.name.trim()}
              className="btn-primary text-lg px-12 py-4 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center space-x-3">
                  <div className="loading-spinner w-6 h-6"></div>
                  <span>Creating Character...</span>
                </div>
              ) : (
                'Start Your Journey'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
