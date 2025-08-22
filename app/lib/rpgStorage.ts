// RPG Storage System for Skill Tree Game

export interface PlayerProgress {
  id: string
  name: string
  totalXP: number
  currentXPBuff: number
  unlockedSkills: string[]
  completedQuestions: number
  correctAnswers: number
  categoryLockouts: string[] // Categories grayed out for one turn
  lastWildCard: string | null
  skillPoints: Record<string, number>
  createdAt: string
  lastPlayed: string
}

export interface QuestionResult {
  category: string
  difficulty: 'easy' | 'normal' | 'hard'
  correct: boolean
  xpEarned: number
  timestamp: string
}

export interface WildCardResult {
  type: 'reflect' | 'project'
  xpEarned: number
  xpBuffApplied: number
  timestamp: string
}

export interface SkillDefinition {
  name: string
  tier: 'basic' | 'intermediate' | 'advanced' | 'expert' | 'master'
  prerequisites?: string[]
  category: string
}

export interface PlayerStats {
  name: string
  totalXP: number
  accuracy: string
  completedQuestions: number
  correctAnswers: number
  unlockedSkills: number
  currentXPBuff: string
}

const STORAGE_KEYS = {
  PLAYER_PROGRESS: 'rpg_player_progress',
  QUESTION_HISTORY: 'rpg_question_history',
  WILD_CARD_HISTORY: 'rpg_wild_card_history'
}

export class RPGStorage {
  // Player Progress Management
  static savePlayerProgress(progress: PlayerProgress): boolean {
    try {
      localStorage.setItem(STORAGE_KEYS.PLAYER_PROGRESS, JSON.stringify(progress))
      return true
    } catch (error) {
      console.error('Failed to save player progress:', error)
      return false
    }
  }

  static getPlayerProgress(): PlayerProgress | null {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.PLAYER_PROGRESS)
      return stored ? JSON.parse(stored) : null
    } catch (error) {
      console.error('Failed to load player progress:', error)
      return null
    }
  }

  static createNewPlayer(name: string): PlayerProgress {
    const newPlayer: PlayerProgress = {
      id: Date.now().toString(),
      name,
      totalXP: 0,
      currentXPBuff: 1.0,
      unlockedSkills: ['User Research', 'Copywriting', 'Analytics Basics'], // Starting skills
      completedQuestions: 0,
      correctAnswers: 0,
      categoryLockouts: [],
      lastWildCard: null,
      skillPoints: {
        experienceDesign: 0,
        contentCreative: 0,
        measurement: 0,
        presentation: 0,
        enterpriseThinking: 0,
        crm: 0,
        media: 0
      },
      createdAt: new Date().toISOString(),
      lastPlayed: new Date().toISOString()
    }
    
    this.savePlayerProgress(newPlayer)
    return newPlayer
  }

  static updatePlayerXP(category: string, xpEarned: number, correct: boolean): boolean {
    try {
      const progress = this.getPlayerProgress()
      if (!progress) return false

      // Apply XP buff if active
      const buffedXP = Math.round(xpEarned * progress.currentXPBuff)
      
      // Update total XP
      progress.totalXP += buffedXP
      
      // Update category-specific XP
      progress.skillPoints[category] = (progress.skillPoints[category] || 0) + buffedXP
      
      // Update stats
      progress.completedQuestions += 1
      if (correct) {
        progress.correctAnswers += 1
      }
      
      // Reset XP buff after use
      progress.currentXPBuff = 1.0
      
      // Update last played
      progress.lastPlayed = new Date().toISOString()
      
      // Check for new skill unlocks
      this.checkSkillUnlocks(progress)
      
      this.savePlayerProgress(progress)
      return true
    } catch (error) {
      console.error('Failed to update player XP:', error)
      return false
    }
  }

  static applyWildCard(type: 'reflect' | 'project'): boolean {
    try {
      const progress = this.getPlayerProgress()
      if (!progress) return false

      const wildCardXP = type === 'reflect' ? 50 : 50
      const xpBuff = type === 'reflect' ? 1.1 : 1.15

      progress.totalXP += wildCardXP
      progress.currentXPBuff = xpBuff
      progress.lastWildCard = type
      progress.lastPlayed = new Date().toISOString()

      this.savePlayerProgress(progress)
      return true
    } catch (error) {
      console.error('Failed to apply wild card:', error)
      return false
    }
  }

  static addCategoryLockout(category: string): boolean {
    try {
      const progress = this.getPlayerProgress()
      if (!progress) return false

      if (!progress.categoryLockouts.includes(category)) {
        progress.categoryLockouts.push(category)
        this.savePlayerProgress(progress)
      }
      return true
    } catch (error) {
      console.error('Failed to add category lockout:', error)
      return false
    }
  }

  static clearCategoryLockouts(): boolean {
    try {
      const progress = this.getPlayerProgress()
      if (!progress) return false

      progress.categoryLockouts = []
      this.savePlayerProgress(progress)
      return true
    } catch (error) {
      console.error('Failed to clear category lockouts:', error)
      return false
    }
  }

  // Skill Unlock Logic
  private static checkSkillUnlocks(progress: PlayerProgress): void {
    const allSkills = this.getAllSkills()
    const unlockedSkills = new Set(progress.unlockedSkills)
    
    allSkills.forEach(skill => {
      if (!unlockedSkills.has(skill.name)) {
        if (this.canUnlockSkill(skill, progress)) {
          progress.unlockedSkills.push(skill.name)
        }
      }
    })
  }

  private static canUnlockSkill(skill: SkillDefinition, progress: PlayerProgress): boolean {
    // Basic skills are always available
    if (skill.tier === 'basic') return true
    
    // Check XP requirements
    if (skill.tier === 'intermediate' && progress.totalXP < 500) return false
    if (skill.tier === 'advanced' && progress.totalXP < 1000) return false
    if (skill.tier === 'expert' && progress.totalXP < 2500) return false
    if (skill.tier === 'master' && progress.totalXP < 4000) return false
    
    // Check cross-functional requirements
    if (skill.prerequisites) {
      return skill.prerequisites.every((prereq: string) => 
        progress.unlockedSkills.includes(prereq)
      )
    }
    
    return true
  }

  private static getAllSkills(): SkillDefinition[] {
    // This would be populated from the game config
    // For now, return basic structure
    return []
  }

  // Question History
  static saveQuestionResult(result: QuestionResult): boolean {
    try {
      const history = this.getQuestionHistory()
      history.push(result)
      localStorage.setItem(STORAGE_KEYS.QUESTION_HISTORY, JSON.stringify(history))
      return true
    } catch (error) {
      console.error('Failed to save question result:', error)
      return false
    }
  }

  static getQuestionHistory(): QuestionResult[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.QUESTION_HISTORY)
      return stored ? JSON.parse(stored) : []
    } catch (error) {
      console.error('Failed to load question history:', error)
      return []
    }
  }

  // Wild Card History
  static saveWildCardResult(result: WildCardResult): boolean {
    try {
      const history = this.getWildCardHistory()
      history.push(result)
      localStorage.setItem(STORAGE_KEYS.WILD_CARD_HISTORY, JSON.stringify(history))
      return true
    } catch (error) {
      console.error('Failed to save wild card result:', error)
      return false
    }
  }

  static getWildCardHistory(): WildCardResult[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.WILD_CARD_HISTORY)
      return stored ? JSON.parse(stored) : []
    } catch (error) {
      console.error('Failed to load wild card history:', error)
      return []
    }
  }

  // Utility Methods
  static clearAllData(): boolean {
    try {
      localStorage.removeItem(STORAGE_KEYS.PLAYER_PROGRESS)
      localStorage.removeItem(STORAGE_KEYS.QUESTION_HISTORY)
      localStorage.removeItem(STORAGE_KEYS.WILD_CARD_HISTORY)
      return true
    } catch (error) {
      console.error('Failed to clear all data:', error)
      return false
    }
  }

  static getPlayerStats(): PlayerStats | null {
    const progress = this.getPlayerProgress()
    if (!progress) return null

    const accuracy = progress.completedQuestions > 0 
      ? (progress.correctAnswers / progress.completedQuestions * 100).toFixed(1)
      : 0

    return {
      name: progress.name,
      totalXP: progress.totalXP,
      accuracy: `${accuracy}%`,
      completedQuestions: progress.completedQuestions,
      correctAnswers: progress.correctAnswers,
      unlockedSkills: progress.unlockedSkills.length,
      currentXPBuff: progress.currentXPBuff > 1.0 ? `${((progress.currentXPBuff - 1) * 100).toFixed(0)}%` : 'None'
    }
  }
}
