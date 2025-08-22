// Game configuration constants

export const GAME_CONFIG = {
  BOARD_SPACES: 48,
  ACTION_TILE_INTERVAL: 7, // Action tiles every 7 spaces
  MAX_PLAYERS: 13,
  MAX_ROLLS_PER_SESSION: 30,
  STARTING_SKILL_POINTS: 13,
  MIN_SKILL_VALUE: 1,
  MAX_SKILL_VALUE: 5
}

export const SKILL_ATTRIBUTES = {
  LEADERSHIP: 'leadership',
  COMMUNICATION: 'communication',
  ANALYTICS: 'analytics',
  CREATIVITY: 'creativity',
  STRATEGY: 'strategy',
  TECHNICAL: 'technical'
} as const

export type SkillAttribute = typeof SKILL_ATTRIBUTES[keyof typeof SKILL_ATTRIBUTES]

export const SKILL_NAMES = {
  [SKILL_ATTRIBUTES.LEADERSHIP]: 'Leadership',
  [SKILL_ATTRIBUTES.COMMUNICATION]: 'Communication',
  [SKILL_ATTRIBUTES.ANALYTICS]: 'Analytics',
  [SKILL_ATTRIBUTES.CREATIVITY]: 'Creativity',
  [SKILL_ATTRIBUTES.STRATEGY]: 'Strategy',
  [SKILL_ATTRIBUTES.TECHNICAL]: 'Technical'
}

export const CHARACTER_CLASSES = {
  STRATEGIST: {
    name: 'Strategist',
    description: 'Master of planning and analysis',
    startingBonus: {
      [SKILL_ATTRIBUTES.STRATEGY]: 2,
      [SKILL_ATTRIBUTES.ANALYTICS]: 1
    } as Record<SkillAttribute, number>
  },
  CREATOR: {
    name: 'Creator',
    description: 'Innovative problem solver',
    startingBonus: {
      [SKILL_ATTRIBUTES.CREATIVITY]: 2,
      [SKILL_ATTRIBUTES.TECHNICAL]: 1
    } as Record<SkillAttribute, number>
  },
  ANALYST: {
    name: 'Analyst',
    description: 'Data-driven decision maker',
    startingBonus: {
      [SKILL_ATTRIBUTES.ANALYTICS]: 2,
      [SKILL_ATTRIBUTES.TECHNICAL]: 1
    } as Record<SkillAttribute, number>
  },
  CONNECTOR: {
    name: 'Connector',
    description: 'Relationship builder and communicator',
    startingBonus: {
      [SKILL_ATTRIBUTES.COMMUNICATION]: 2,
      [SKILL_ATTRIBUTES.LEADERSHIP]: 1
    } as Record<SkillAttribute, number>
  }
}

export const DICE_RESULTS = {
  ADVANCE: {
    probability: 0.4,
    description: 'Move forward 2-4 spaces',
    minSpaces: 2,
    maxSpaces: 4
  },
  REFLECT: {
    probability: 0.3,
    description: 'Move 1 space + answer reflection question',
    spaces: 1
  },
  PROJECT: {
    probability: 0.3,
    description: 'Move 1 space + set goal',
    spaces: 1
  }
}

export const ACTION_CATEGORIES = {
  SKILL_BUILD: {
    name: 'Skill Build',
    description: 'Complete training, learn new technique',
    skillPoints: 1
  },
  NETWORKING: {
    name: 'Networking',
    description: 'Connect with colleagues, build relationships',
    skillPoints: 1
  },
  SHOWCASE: {
    name: 'Showcase',
    description: 'Present work, demonstrate expertise',
    skillPoints: 2
  },
  STRATEGY: {
    name: 'Strategy',
    description: 'Plan campaigns, analyze performance',
    skillPoints: 1
  },
  BUILD: {
    name: 'Build',
    description: 'Create project templates (30min/1hr/half-day complexity)',
    skillPoints: 2
  }
}
