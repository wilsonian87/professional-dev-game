'use client'

import { useState, useEffect } from 'react'
import { DIFFICULTY_TIERS, WILD_CARD_TYPES, SAMPLE_QUESTIONS } from '../../lib/gameConfig'

export default function QuestionCard({ 
  category, 
  onQuestionComplete, 
  onWildCard, 
  playerProgress 
}) {
  // Game state management
  const [gameState, setGameState] = useState('difficulty') // 'difficulty', 'question', 'wildCard'
  const [selectedDifficulty, setSelectedDifficulty] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(null)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [isCardFlipped, setIsCardFlipped] = useState(false)
  const [showWildCard, setShowWildCard] = useState(false)
  const [wildCardType, setWildCardType] = useState(null)
  
  // Button governance and spam prevention
  const [isProcessing, setIsProcessing] = useState(false)
  const [hasSubmitted, setHasSubmitted] = useState(false)

  // Debug logging
  useEffect(() => {
    console.log('QuestionCard - Category changed:', category)
    console.log('QuestionCard - Current game state:', gameState)
    console.log('QuestionCard - Current question:', currentQuestion)
  }, [category, gameState, currentQuestion])

  // Get available questions for the category
  const getAvailableQuestions = (categoryKey, difficulty) => {
    console.log('Getting questions for:', categoryKey, difficulty)
    const questions = SAMPLE_QUESTIONS[categoryKey]?.[difficulty] || []
    console.log('Available questions:', questions.length)
    return questions
  }

  // Check if wild card should trigger
  const checkWildCardChance = (difficulty) => {
    const wildCardChance = DIFFICULTY_TIERS[difficulty].wildCardChance
    const random = Math.random()
    const isWildCard = random < wildCardChance
    
    console.log(`Wild card check: ${random} < ${wildCardChance} = ${isWildCard}`)
    
    return isWildCard
  }

  // Load question with proper error handling
  const loadQuestion = (categoryKey, difficulty) => {
    console.log('Loading question for:', categoryKey, difficulty)
    
    try {
      const questions = getAvailableQuestions(categoryKey, difficulty)
      
      if (questions.length === 0) {
        console.error(`No questions found for ${categoryKey} - ${difficulty}`)
        return null
      }
      
      // Random question selection
      const randomIndex = Math.floor(Math.random() * questions.length)
      const question = questions[randomIndex]
      
      console.log('Selected question:', question)
      
      return question
      
    } catch (error) {
      console.error('Failed to load question:', error)
      return null
    }
  }

  // Handle difficulty selection with governance
  const handleDifficultySelect = async (difficulty) => {
    if (isProcessing || gameState !== 'difficulty') {
      console.log('Difficulty selection blocked - processing:', isProcessing, 'state:', gameState)
      return
    }
    
    console.log('Difficulty selected:', difficulty)
    
    setIsProcessing(true)
    setSelectedDifficulty(difficulty)
    
    // Small delay to prevent rapid clicks
    await new Promise(resolve => setTimeout(resolve, 100))
    
    // Check for wild card
    if (checkWildCardChance(difficulty)) {
      console.log('Wild card triggered!')
      const wildCardTypes = Object.keys(WILD_CARD_TYPES)
      const randomType = wildCardTypes[Math.floor(Math.random() * wildCardTypes.length)]
      
      setWildCardType(randomType)
      setShowWildCard(true)
      setGameState('wildCard')
      
    } else {
      // Load and display question
      console.log('Loading regular question...')
      const question = loadQuestion(category, difficulty)
      
      if (question) {
        setCurrentQuestion(question)
        setGameState('question')
        
        // Trigger card flip animation
        setTimeout(() => {
          setIsCardFlipped(true)
          console.log('Card flip animation triggered')
        }, 500)
      } else {
        console.error('Failed to load question, resetting to difficulty selection')
        setGameState('difficulty')
        setSelectedDifficulty(null)
      }
    }
    
    setIsProcessing(false)
  }

  // Handle answer selection with governance
  const handleAnswerSelect = (answerIndex) => {
    if (isAnswered || isProcessing || hasSubmitted || gameState !== 'question') {
      console.log('Answer selection blocked:', { isAnswered, isProcessing, hasSubmitted, gameState })
      return
    }
    
    console.log('Answer selected:', answerIndex)
    
    setSelectedAnswer(answerIndex)
    setIsAnswered(true)
    setHasSubmitted(true)
    setIsProcessing(true)
    
    // Calculate XP with buff
    const baseXP = DIFFICULTY_TIERS[selectedDifficulty].xp
    const buffedXP = Math.round(baseXP * (playerProgress?.currentXPBuff || 1.0))
    const isCorrect = answerIndex === currentQuestion.correct
    
    console.log('Answer processing:', { 
      selected: answerIndex, 
      correct: currentQuestion.correct, 
      isCorrect, 
      baseXP, 
      buffedXP 
    })
    
    // Call completion handler
    onQuestionComplete({
      category,
      difficulty: selectedDifficulty,
      correct: isCorrect,
      xpEarned: isCorrect ? buffedXP : 0,
      selectedAnswer: answerIndex,
      correctAnswer: currentQuestion.correct
    })
    
    // Reset processing state after delay
    setTimeout(() => {
      setIsProcessing(false)
    }, 1000)
  }

  // Handle wild card completion
  const handleWildCardComplete = () => {
    if (isProcessing) return
    
    console.log('Wild card completed, loading question...')
    
    setIsProcessing(true)
    
    if (wildCardType) {
      onWildCard(wildCardType)
    }
    
    // Move to question after wild card
    const question = loadQuestion(category, selectedDifficulty)
    
    if (question) {
      setCurrentQuestion(question)
      setGameState('question')
      setShowWildCard(false)
      
      // Trigger card flip animation
      setTimeout(() => {
        setIsCardFlipped(true)
        console.log('Wild card question card flip triggered')
      }, 500)
    } else {
      console.error('Failed to load question after wild card')
      setGameState('difficulty')
    }
    
    setIsProcessing(false)
  }

  // Reset card state
  const resetCard = () => {
    console.log('Resetting question card')
    setGameState('difficulty')
    setSelectedDifficulty(null)
    setCurrentQuestion(null)
    setSelectedAnswer(null)
    setIsAnswered(false)
    setIsCardFlipped(false)
    setShowWildCard(false)
    setWildCardType(null)
    setIsProcessing(false)
    setHasSubmitted(false)
  }

  // Reset card when category changes
  useEffect(() => {
    console.log('Category changed, resetting card')
    resetCard()
  }, [category])

  // Difficulty selection view
  if (gameState === 'difficulty') {
    return (
      <div className="game-board animate-fade-in-up">
        <div className="text-center mb-8">
          <h2 className="game-title text-2xl mb-4">Choose Difficulty</h2>
          <p className="text-lg text-gray-600">Select your challenge level</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {Object.entries(DIFFICULTY_TIERS).map(([difficulty, config]) => (
            <div
              key={difficulty}
              onClick={() => handleDifficultySelect(difficulty)}
              className={`difficulty-card cursor-pointer transition-all duration-300 ${
                isProcessing ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'
              }`}
            >
              <div className={`w-full h-40 rounded-2xl bg-gradient-to-br ${
                difficulty === 'easy' ? 'from-green-200 to-green-300' :
                difficulty === 'normal' ? 'from-yellow-200 to-yellow-300' :
                'from-red-200 to-red-300'
              } p-6 flex flex-col items-center justify-center text-center`}>
                
                <div className="text-4xl mb-4">
                  {difficulty === 'easy' ? '🌱' : difficulty === 'normal' ? '⚡' : '🔥'}
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-2 capitalize">
                  {difficulty}
                </h3>
                
                <div className="text-2xl font-bold text-gray-700 mb-2">
                  {config.xp} XP
                </div>
                
                <div className="text-sm text-gray-600">
                  Wild Card: {Math.round(config.wildCardChance * 100)}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Wild card view
  if (gameState === 'wildCard' && showWildCard) {
    const wildCard = WILD_CARD_TYPES[wildCardType]
    
    return (
      <div className="game-board animate-fade-in-up">
        <div className="stats-card p-8 text-center max-w-2xl mx-auto">
          <div className="text-6xl mb-6">🎲</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Wild Card!</h2>
          
          <div className="bg-gradient-to-r from-[#FAF8F5] to-[#F0EDE8] rounded-xl p-6 mb-6">
            <div className="text-lg text-gray-700 mb-4">
              {wildCardType === 'reflect' 
                ? "Take a moment to reflect on your professional growth journey."
                : "Set an intention for your next learning session."
              }
            </div>
            
            <div className="text-2xl font-bold text-[#7C9885] mb-2">
              +{wildCard.xp} XP
            </div>
            
            <div className="text-sm text-[#F4A261] font-medium">
              +{Math.round((wildCard.xpBuff - 1) * 100)}% XP bonus for next question
            </div>
          </div>
          
          <button
            onClick={handleWildCardComplete}
            disabled={isProcessing}
            className={`btn-primary text-lg px-8 py-4 ${
              isProcessing ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isProcessing ? 'Processing...' : 'Continue to Question'}
          </button>
        </div>
      </div>
    )
  }

  // Question view
  if (gameState === 'question' && currentQuestion) {
    return (
      <div className="game-board animate-fade-in-up">
        <div className="max-w-4xl mx-auto">
          {/* Question Card */}
          <div className={`question-card relative mb-8 ${isCardFlipped ? 'card-flip' : ''}`}>
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              
              {/* Card Header */}
              <div className="bg-gradient-to-r from-[#7C9885] to-[#6A8A73] p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm font-medium opacity-90">Category</div>
                  <div className="text-sm font-medium opacity-90">Difficulty</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-lg font-bold capitalize">{category}</div>
                  <div className="text-lg font-bold capitalize">{selectedDifficulty}</div>
                </div>
              </div>
              
              {/* Difficulty Stamp */}
              {isCardFlipped && (
                <div className={`absolute top-6 right-6 w-20 h-20 rounded-full flex items-center justify-center text-white font-bold text-sm transform rotate-12 ${
                  selectedDifficulty === 'easy' ? 'bg-green-500' :
                  selectedDifficulty === 'normal' ? 'bg-yellow-500' :
                  'bg-red-500'
                } animate-bounce-in`}>
                  {selectedDifficulty === 'easy' ? 'EASY' : 
                   selectedDifficulty === 'normal' ? 'NORMAL' : 'HARD'}
                </div>
              )}
              
              {/* Question Content */}
              <div className="p-8">
                <div className="text-xl text-gray-800 mb-8 leading-relaxed">
                  {currentQuestion.question}
                </div>
                
                {/* Answer Options */}
                <div className="space-y-4">
                  {currentQuestion.options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={isAnswered || isProcessing}
                      className={`w-full p-4 text-left rounded-xl border-2 transition-all duration-300 ${
                        isAnswered
                          ? index === currentQuestion.correct
                            ? 'border-green-500 bg-green-50 text-green-800'
                            : index === selectedAnswer && index !== currentQuestion.correct
                            ? 'border-red-500 bg-red-50 text-red-800'
                            : 'border-gray-200 bg-gray-50 text-gray-600'
                          : 'border-gray-200 hover:border-[#7C9885] hover:bg-[#7C9885]/5 cursor-pointer'
                      } ${
                        isProcessing ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-bold ${
                          isAnswered
                            ? index === currentQuestion.correct
                              ? 'border-green-500 bg-green-500 text-white'
                              : index === selectedAnswer && index !== currentQuestion.correct
                              ? 'border-red-500 bg-red-500 text-white'
                              : 'border-gray-300 bg-gray-300 text-gray-600'
                            : 'border-gray-300 bg-gray-100 text-gray-600'
                        }`}>
                          {String.fromCharCode(65 + index)} {/* A, B, C, D */}
                        </div>
                        <span className="font-medium">{option}</span>
                      </div>
                    </button>
                  ))}
                </div>
                
                {/* XP Display */}
                {isAnswered && (
                  <div className="mt-6 p-4 bg-gradient-to-r from-[#FAF8F5] to-[#F0EDE8] rounded-xl text-center">
                    <div className="text-lg font-bold text-gray-800 mb-2">
                      {selectedAnswer === currentQuestion.correct ? 'Correct!' : 'Incorrect'}
                    </div>
                    <div className="text-2xl font-bold text-[#7C9885]">
                      {selectedAnswer === currentQuestion.correct 
                        ? `+${Math.round(currentQuestion.xp * (playerProgress?.currentXPBuff || 1.0))} XP`
                        : '+0 XP'
                      }
                    </div>
                    {playerProgress?.currentXPBuff > 1.0 && (
                      <div className="text-sm text-[#F4A261] mt-1">
                        XP Buff Applied: +{Math.round((playerProgress.currentXPBuff - 1) * 100)}%
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Continue Button */}
          {isAnswered && (
            <div className="text-center">
              <button
                onClick={resetCard}
                disabled={isProcessing}
                className={`btn-primary text-lg px-8 py-4 ${
                  isProcessing ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                Choose Another Category
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }

  // Fallback - should never reach here
  console.error('QuestionCard reached unexpected state:', { gameState, currentQuestion, category })
  return (
    <div className="game-board animate-fade-in-up">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-red-600 mb-4">Error Loading Question</h2>
        <p className="text-gray-600 mb-4">Something went wrong. Please try again.</p>
        <button
          onClick={resetCard}
          className="btn-primary px-6 py-3"
        >
          Reset
        </button>
      </div>
    </div>
  )
}
