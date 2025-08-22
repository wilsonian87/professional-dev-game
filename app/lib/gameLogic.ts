// Core game mechanics and logic

import { DICE_RESULTS, GAME_CONFIG, ACTION_CATEGORIES } from '../data/gameConfig'
import { DiceResult, ActionTile } from '../types/game'
import { REFLECTION_QUESTIONS, PROJECT_CHALLENGES, SKILL_BUILD_ACTIVITIES, NETWORKING_ACTIVITIES, SHOWCASE_OPPORTUNITIES } from '../data/gameContent'

export class GameLogic {
  // Roll the dice and determine result
  static rollDice(): DiceResult {
    const random = Math.random()
    let cumulativeProbability = 0
    
    // Determine roll type based on probabilities
    if (random < DICE_RESULTS.ADVANCE.probability) {
      const spaces = Math.floor(Math.random() * 
        (DICE_RESULTS.ADVANCE.maxSpaces - DICE_RESULTS.ADVANCE.minSpaces + 1)) + 
        DICE_RESULTS.ADVANCE.minSpaces
      
      return {
        type: 'advance',
        spaces,
        description: `Move forward ${spaces} spaces`
      }
    }
    
    cumulativeProbability += DICE_RESULTS.ADVANCE.probability
    
    if (random < cumulativeProbability + DICE_RESULTS.REFLECT.probability) {
      return {
        type: 'reflect',
        spaces: DICE_RESULTS.REFLECT.spaces,
        description: DICE_RESULTS.REFLECT.description,
        requiresAction: true
      }
    }
    
    cumulativeProbability += DICE_RESULTS.REFLECT.probability
    
    if (random < cumulativeProbability + DICE_RESULTS.PROJECT.probability) {
      return {
        type: 'project',
        spaces: DICE_RESULTS.PROJECT.spaces,
        description: DICE_RESULTS.PROJECT.description,
        requiresAction: true
      }
    }
    
    // Fallback to advance
    return {
      type: 'advance',
      spaces: 2,
      description: 'Move forward 2 spaces'
    }
  }

  // Check if current position is an action tile
  static isActionTile(position: number): boolean {
    return position > 0 && position % GAME_CONFIG.ACTION_TILE_INTERVAL === 0
  }

  // Get action tile information for current position
  static getActionTile(position: number): ActionTile | null {
    if (!this.isActionTile(position)) return null
    
    const actionTypes = Object.values(ACTION_CATEGORIES)
    const actionIndex = Math.floor(position / GAME_CONFIG.ACTION_TILE_INTERVAL) - 1
    const actionType = actionTypes[actionIndex % actionTypes.length]
    
    return {
      position,
      category: actionType.name,
      description: actionType.description,
      skillPoints: actionType.skillPoints,
      completed: false
    }
  }

  // Calculate new position after dice roll
  static calculateNewPosition(currentPosition: number, diceResult: DiceResult): number {
    const newPosition = currentPosition + diceResult.spaces
    
    // Ensure player doesn't go beyond the board
    return Math.min(newPosition, GAME_CONFIG.BOARD_SPACES)
  }

  // Check if game is complete
  static isGameComplete(position: number, totalRolls: number): boolean {
    return position >= GAME_CONFIG.BOARD_SPACES || totalRolls >= GAME_CONFIG.MAX_ROLLS_PER_SESSION
  }

  // Get game progress percentage
  static getGameProgress(position: number): number {
    return Math.min((position / GAME_CONFIG.BOARD_SPACES) * 100, 100)
  }

  // Get remaining spaces to finish
  static getRemainingSpaces(position: number): number {
    return Math.max(GAME_CONFIG.BOARD_SPACES - position, 0)
  }

  // Get action tile positions
  static getActionTilePositions(): number[] {
    const positions: number[] = []
    for (let i = GAME_CONFIG.ACTION_TILE_INTERVAL; i <= GAME_CONFIG.BOARD_SPACES; i += GAME_CONFIG.ACTION_TILE_INTERVAL) {
      positions.push(i)
    }
    return positions
  }

  // Calculate skill points gained from action
  static calculateSkillPoints(actionCategory: string): number {
    const actionType = Object.values(ACTION_CATEGORIES).find(cat => cat.name === actionCategory)
    return actionType?.skillPoints || 0
  }

  // Validate game state
  static validateGameState(gameSession: { player_id?: string; current_position?: number; total_rolls?: number; total_skill_points?: number }): { isValid: boolean; errors: string[] } {
    const errors: string[] = []
    
    if (!gameSession.player_id) {
      errors.push('Missing player ID')
    }
    
    if (typeof gameSession.current_position !== 'number' || gameSession.current_position < 0) {
      errors.push('Invalid current position')
    }
    
    if (typeof gameSession.total_rolls !== 'number' || gameSession.total_rolls < 0) {
      errors.push('Invalid total rolls')
    }
    
    if (typeof gameSession.total_skill_points !== 'number' || gameSession.total_skill_points < 0) {
      errors.push('Invalid skill points')
    }
    
    if (typeof gameSession.current_position === 'number' && gameSession.current_position > GAME_CONFIG.BOARD_SPACES) {
      errors.push('Position exceeds board size')
    }
    
    if (typeof gameSession.total_rolls === 'number' && gameSession.total_rolls > GAME_CONFIG.MAX_ROLLS_PER_SESSION) {
      errors.push('Total rolls exceed maximum')
    }
    
    return {
      isValid: errors.length === 0,
      errors
    }
  }

  // Get random reflection question for a skill
  static getRandomReflectionQuestion(skill: string): string {
    const questions = REFLECTION_QUESTIONS[skill.toUpperCase() as keyof typeof REFLECTION_QUESTIONS]
    if (questions && questions.length > 0) {
      return questions[Math.floor(Math.random() * questions.length)]
    }
    return "What did you learn today?"
  }

  // Get random project challenge
  static getRandomProjectChallenge(complexity: 'QUICK_30MIN' | 'MEDIUM_1HR' | 'COMPLEX_HALF_DAY'): string {
    const challenges = PROJECT_CHALLENGES[complexity]
    if (challenges && challenges.length > 0) {
      return challenges[Math.floor(Math.random() * challenges.length)]
    }
    return "Create something useful for your team"
  }

  // Get random skill build activity
  static getRandomSkillBuildActivity(skill: string): string {
    const activities = SKILL_BUILD_ACTIVITIES[skill.toUpperCase() as keyof typeof SKILL_BUILD_ACTIVITIES]
    if (activities && activities.length > 0) {
      return activities[Math.floor(Math.random() * activities.length)]
    }
    return "Practice this skill in your daily work"
  }

  // Get random networking activity
  static getRandomNetworkingActivity(): string {
    if (NETWORKING_ACTIVITIES && NETWORKING_ACTIVITIES.length > 0) {
      return NETWORKING_ACTIVITIES[Math.floor(Math.random() * NETWORKING_ACTIVITIES.length)]
    }
    return "Connect with a colleague"
  }

  // Get random showcase opportunity
  static getRandomShowcaseOpportunity(): string {
    if (SHOWCASE_OPPORTUNITIES && SHOWCASE_OPPORTUNITIES.length > 0) {
      return SHOWCASE_OPPORTUNITIES[Math.floor(Math.random() * SHOWCASE_OPPORTUNITIES.length)]
    }
    return "Share your expertise with the team"
  }
}
