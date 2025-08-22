// Phase 1: Browser localStorage system
// This will be replaced with Supabase in Phase 2

const STORAGE_KEYS = {
  PLAYERS: 'game_players',
  CURRENT_PLAYER: 'current_player',
  GAME_SESSION: 'current_game_session',
  LEADERBOARD: 'game_leaderboard'
}

export class GameStorage {
  static savePlayer(playerData: { id: string; name: string; character_class: string; skills: Record<string, number> }) {
    try {
      const players = this.getAllPlayers()
      const existingIndex = players.findIndex((p: { id: string }) => p.id === playerData.id)
      
      if (existingIndex >= 0) {
        players[existingIndex] = playerData
      } else {
        players.push(playerData)
      }
      
      localStorage.setItem(STORAGE_KEYS.PLAYERS, JSON.stringify(players))
      localStorage.setItem(STORAGE_KEYS.CURRENT_PLAYER, JSON.stringify(playerData))
      return playerData
    } catch (error) {
      console.error('Failed to save player:', error)
      throw new Error('Could not save player data')
    }
  }

  static getAllPlayers() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PLAYERS)
      return data ? JSON.parse(data) : []
    } catch (error) {
      console.error('Failed to load players:', error)
      return []
    }
  }

  static getCurrentPlayer() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CURRENT_PLAYER)
      return data ? JSON.parse(data) : null
    } catch (error) {
      console.error('Failed to load current player:', error)
      return null
    }
  }

  static saveGameSession(gameData: { id: string; player_id: string; current_position: number; total_rolls: number; total_skill_points: number; completed_at?: string | null }) {
    try {
      localStorage.setItem(STORAGE_KEYS.GAME_SESSION, JSON.stringify(gameData))
      
      // Also update leaderboard if game is complete
      if (gameData.completed_at && typeof gameData.completed_at === 'string') {
        this.updateLeaderboard({
          id: gameData.id,
          total_rolls: gameData.total_rolls,
          total_skill_points: gameData.total_skill_points,
          completed_at: gameData.completed_at
        })
      }
      
      return gameData
    } catch (error) {
      console.error('Failed to save game session:', error)
      throw new Error('Could not save game progress')
    }
  }

  static getGameSession() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.GAME_SESSION)
      return data ? JSON.parse(data) : null
    } catch (error) {
      console.error('Failed to load game session:', error)
      return null
    }
  }

  static updateLeaderboard(gameData: { id: string; total_rolls: number; total_skill_points: number; completed_at: string }) {
    try {
      const leaderboard = this.getLeaderboard()
      const player = this.getCurrentPlayer()
      
      if (!player) return
      
      const entry = {
        id: gameData.id,
        name: player.name,
        total_rolls: gameData.total_rolls,
        total_skill_points: gameData.total_skill_points,
        completed_at: gameData.completed_at
      }
      
      // Remove existing entry for this player if exists
      const filtered = leaderboard.filter((l: { name: string }) => l.name !== player.name)
      filtered.push(entry)
      
      // Sort by skill points desc, then by rolls asc
      filtered.sort((a: { total_skill_points: number; total_rolls: number }, b: { total_skill_points: number; total_rolls: number }) => {
        if (b.total_skill_points !== a.total_skill_points) {
          return b.total_skill_points - a.total_skill_points
        }
        return a.total_rolls - b.total_rolls
      })
      
      localStorage.setItem(STORAGE_KEYS.LEADERBOARD, JSON.stringify(filtered))
    } catch (error) {
      console.error('Failed to update leaderboard:', error)
    }
  }

  static getLeaderboard() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.LEADERBOARD)
      return data ? JSON.parse(data) : []
    } catch (error) {
      console.error('Failed to load leaderboard:', error)
      return []
    }
  }

  static clearGameSession() {
    try {
      localStorage.removeItem(STORAGE_KEYS.GAME_SESSION)
      return true
    } catch (error) {
      console.error('Failed to clear game session:', error)
      return false
    }
  }

  static clearAllData() {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key)
    })
  }
}
