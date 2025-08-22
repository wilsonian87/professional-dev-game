// TypeScript type definitions for the game

export interface Player {
  id: string
  name: string
  character_class: string
  avatar_url?: string
  skills: {
    leadership: number
    communication: number
    analytics: number
    creativity: number
    strategy: number
    technical: number
  }
  created_at: string
}

export interface GameSession {
  id: string
  player_id: string
  current_position: number
  total_rolls: number
  total_skill_points: number
  completed_actions: CompletedAction[]
  game_state: GameState
  completed_at: string | null
  created_at: string
}

export interface CompletedAction {
  position: number
  choice: string
  skillPoints: number
  completed_at: string
}

export interface GameState {
  last_roll_type: string | null
  next_roll_modifier: string | null
  pending_choices: string[]
  current_modal: string | null
}

export interface LeaderboardEntry {
  id: string
  name: string
  total_rolls: number
  total_skill_points: number
  completed_at: string
}

export interface DiceResult {
  type: 'advance' | 'reflect' | 'project'
  spaces: number
  description: string
  requiresAction?: boolean
}

export interface ActionTile {
  position: number
  category: string
  description: string
  skillPoints: number
  completed: boolean
}

export interface CharacterClass {
  name: string
  description: string
  startingBonus: Partial<Player['skills']>
}

export type SkillAttribute = 'leadership' | 'communication' | 'analytics' | 'creativity' | 'strategy' | 'technical'

export interface SkillPointAllocation {
  attribute: SkillAttribute
  currentValue: number
  maxValue: number
  minValue: number
}
