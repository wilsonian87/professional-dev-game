# Cursor Superprompt: Professional Development Game Platform

## CRITICAL INSTRUCTIONS FOR CURSOR

**You are building a complete web application game from scratch. Follow these rules:**

1. **ALWAYS self-evaluate after each major component** using the JSON report card format below
2. **NEVER assume the user has technical expertise** - provide complete setup instructions
3. **BUILD INCREMENTALLY** - each phase should be fully functional before moving to next
4. **DOCUMENT EVERYTHING** - inline comments, README files, troubleshooting guides
5. **ERROR HANDLING IS MANDATORY** - wrap all operations in try/catch, provide user-friendly error messages

## PROJECT OVERVIEW

**Game Concept**: A board game-style professional development platform where players progress through Action tiles by rolling dice, completing challenges, and building skills.

**Target Users**: Corporate teams (13 users max for MVP)
**Game Length**: 25-30 dice rolls per session
**Core Mechanic**: Dual progression system - spend skill points to level up OR skip ahead to progress faster

## TECHNICAL STACK

```json
{
  "phase_1": {
    "frontend": "Next.js 14 (App Router)",
    "styling": "Tailwind CSS", 
    "storage": "localStorage (browser storage)",
    "pdf_generation": "jsPDF + html2canvas"
  },
  "phase_2_upgrade": {
    "database": "Supabase (PostgreSQL)",
    "authentication": "Supabase Auth",
    "deployment": "Vercel",
    "file_handling": "Supabase Storage"
  }
}
```

## FILE STRUCTURE

```
professional-dev-game/
├── README.md                          # Complete setup guide
├── TROUBLESHOOTING.md                 # Common issues & solutions
├── package.json
├── next.config.js
├── tailwind.config.js
├── .env.local.example
├── .env.local                         # Supabase credentials
├── public/
│   ├── icons/                         # Game assets
│   └── placeholder-avatar.png
├── src/
│   ├── app/
│   │   ├── layout.js                  # Root layout
│   │   ├── page.js                    # Landing page
│   │   ├── character-creation/
│   │   │   └── page.js               # Character creation screen
│   │   ├── game/
│   │   │   └── page.js               # Main game board
│   │   ├── leaderboard/
│   │   │   └── page.js               # Leaderboard view
│   │   └── globals.css               # Global styles
│   ├── components/
│   │   ├── ui/                       # Reusable UI components
│   │   ├── game/                     # Game-specific components
│   │   └── forms/                    # Form components
│   ├── lib/
│   │   ├── supabase.js              # Supabase client
│   │   ├── gameLogic.js             # Core game mechanics
│   │   ├── pdfExport.js             # Baseball card generation
│   │   └── utils.js                 # Helper functions
│   ├── hooks/                       # Custom React hooks
│   ├── data/
│   │   ├── gameContent.js           # Questions, challenges, etc.
│   │   └── gameConfig.js            # Game constants
│   └── types/                       # TypeScript definitions (if needed)
```

## PHASE 1: PROJECT SETUP & FOUNDATION

### Step 1.1: Verify Project Setup

**IMPORTANT: Before starting, verify you are in a persistent local directory:**
- Check that the terminal shows the correct folder path  
- Create a test file: `touch test.txt` and verify it appears in the file explorer
- If not in correct location, STOP and ask user to navigate to proper directory

**Only proceed if you can confirm files will be saved to user's local machine.**

### Step 1.2: Initialize Next.js Project

```bash
# Execute these commands only if project doesn't already exist
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir
npm install jspdf html2canvas lucide-react
```

### Step 1.3: localStorage Storage System

Create `src/lib/storage.js`:
```javascript
// Phase 1: Browser localStorage system
// This will be replaced with Supabase in Phase 2

const STORAGE_KEYS = {
  PLAYERS: 'game_players',
  CURRENT_PLAYER: 'current_player',
  GAME_SESSION: 'current_game_session',
  LEADERBOARD: 'game_leaderboard'
}

export class GameStorage {
  static savePlayer(playerData) {
    try {
      const players = this.getAllPlayers()
      const existingIndex = players.findIndex(p => p.id === playerData.id)
      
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

  static saveGameSession(gameData) {
    try {
      localStorage.setItem(STORAGE_KEYS.GAME_SESSION, JSON.stringify(gameData))
      
      // Also update leaderboard if game is complete
      if (gameData.completed_at) {
        this.updateLeaderboard(gameData)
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

  static updateLeaderboard(gameData) {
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
      const filtered = leaderboard.filter(l => l.name !== player.name)
      filtered.push(entry)
      
      // Sort by skill points desc, then by rolls asc
      filtered.sort((a, b) => {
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

  static clearAllData() {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key)
    })
  }
}
```

## GAME MECHANICS SPECIFICATION

### Character Creation
- **6 Skill Attributes**: Leadership, Communication, Analytics, Creativity, Strategy, Technical
- **Point Distribution**: 13 total points, 1-5 per attribute
- **Classes**: Strategist, Creator, Analyst, Connector (affects starting bonuses)
- **Avatar Upload**: Phone photo integration via file input

### Game Board Logic
- **Total Spaces**: 48 spaces
- **Action Tiles**: Every 7 spaces (7 total action opportunities)
- **Dice Results**: 
  - Advance (40%): Move 2-4 spaces forward
  - Reflect (30%): Move 1 space + answer reflection question
  - Project (30%): Move 1 space + set goal

### Action Categories
1. **Skill Build**: Complete training, learn new technique
2. **Networking**: Connect with colleagues, build relationships  
3. **Showcase**: Present work, demonstrate expertise
4. **Strategy**: Plan campaigns, analyze performance
5. **Build**: Create project templates (30min/1hr/half-day complexity)

## DATA STRUCTURE (PHASE 1: localStorage)

### Player Data Structure
```javascript
const playerData = {
  id: 'uuid-string',
  name: 'Player Name',
  avatar_url: 'base64-image-string', // For uploaded photos
  character_class: 'Strategist',
  skills: {
    leadership: 3,
    communication: 2,
    analytics: 4,
    creativity: 1,
    strategy: 2,
    technical: 1
  },
  created_at: '2024-01-01T10:00:00Z'
}
```

### Game Session Structure
```javascript
const gameSession = {
  id: 'uuid-string',
  player_id: 'player-uuid',
  current_position: 15,
  total_rolls: 12,
  total_skill_points: 8,
  completed_actions: [
    {
      position: 7,
      category: 'Skill Build',
      action: 'Complete React Training',
      skill_gained: 'technical',
      completed_at: '2024-01-01T10:30:00Z'
    }
  ],
  game_state: {
    last_roll_type: 'advance',
    next_roll_modifier: null,
    pending_choices: []
  },
  completed_at: null, // or timestamp when finished
  created_at: '2024-01-01T10:00:00Z'
}
```

### Leaderboard Structure
```javascript
const leaderboardEntry = {
  id: 'game-session-uuid',
  name: 'Player Name',
  total_rolls: 25,
  total_skill_points: 12,
  completed_at: '2024-01-01T11:00:00Z'
}
```

## PHASE 2 UPGRADE NOTES (For Later)

When ready to upgrade to Supabase:
1. Replace `GameStorage` class with Supabase client calls
2. Convert localStorage data to PostgreSQL tables
3. Add user authentication
4. Enable real-time leaderboard updates
5. Add proper file storage for avatars

## UI/UX SPECIFICATIONS

### Design System
- **Color Palette**: 
  - Primary: #4F7942 (sage green)
  - Secondary: #8B5A3C (warm brown)
  - Accent: #F4A261 (golden yellow)
  - Background: #FAF9F6 (warm white)
  - Text: #2D3748 (charcoal)

### Typography
```css
/* Tailwind classes to use */
.game-title { @apply text-4xl font-bold text-primary; }
.card-title { @apply text-xl font-semibold text-gray-800; }
.body-text { @apply text-base text-gray-700; }
.button-text { @apply text-sm font-medium; }
```

### Component Specifications

#### Character Creation Form
- Clean, modern form layout
- Interactive skill point allocation (+ / - buttons)
- Real-time point counter
- Class selection with hover effects
- Avatar upload with preview

#### Game Board
- SVG-based board with smooth animations
- Character piece moves with CSS transitions
- Dice animation on roll
- Action cards slide in from side
- Progress indicator

## IMPLEMENTATION PHASES

### Phase 1: Core Game Loop (localStorage - Build this first)
1. Character creation screen ✅
2. Basic game board with dice rolling ✅
3. Action tile interaction ✅
4. Local storage persistence ✅
5. Leaderboard system (localStorage) ✅
6. PDF export functionality ✅

### Phase 2: Backend Upgrade (After Phase 1 is 100% working)
1. Set up Supabase account ✅
2. Convert to Supabase database ✅
3. Add user authentication ✅
4. Deploy to Vercel ✅
5. Multi-user testing ✅

## ERROR HANDLING REQUIREMENTS

### Critical Error Scenarios to Handle:
1. **localStorage quota exceeded**
2. **Invalid character data**
3. **Avatar upload/conversion failures** 
4. **Game state corruption**
5. **PDF generation errors**
6. **Browser compatibility issues**

### Error Handling Pattern:
```javascript
// Use this pattern throughout the application
try {
  // Operation
} catch (error) {
  console.error('Detailed error for debugging:', error)
  // Show user-friendly message
  setError('Something went wrong. Please try again.')
  // For critical errors, provide recovery options
  if (error.name === 'QuotaExceededError') {
    setError('Storage full. Clear some data or use a different browser.')
  }
}
```

## QUALITY CONTROL: MANDATORY REPORT CARD

**After completing each major component, Cursor MUST output this JSON report:**

```json
{
  "component": "Component Name",
  "status": "✅ Complete | ❌ Error | ❓ Needs Review | ⚠️ Issues Found",
  "functionality": {
    "core_features": "✅/❌/❓",
    "error_handling": "✅/❌/❓", 
    "user_experience": "✅/❌/❓",
    "performance": "✅/❌/❓"
  },
  "files_created": ["list", "of", "files"],
  "dependencies_added": ["list", "of", "packages"],
  "next_steps": "What needs to happen next",
  "blockers": "Any unresolved issues",
  "test_instructions": "How to verify this component works"
}
```

## DEVELOPMENT WORKFLOW

1. **Start with Phase 1, Component 1**
2. **Build incrementally** - each component should work before moving on
3. **Test each component** thoroughly before proceeding
4. **Generate report card** after each major milestone
5. **Fix any ❌ or ⚠️ issues** before continuing

## BEGINNER-FRIENDLY INSTRUCTIONS

### How to Start:
1. Open terminal in project folder
2. Run `npm run dev`
3. Open http://localhost:3000
4. Make changes and see them instantly

### If Something Breaks:
1. Check the browser console for errors
2. Look at the terminal for server errors
3. Restart with `npm run dev`
4. Check TROUBLESHOOTING.md

## SUCCESS CRITERIA

**Phase 1 Complete When:**
- ✅ User can create character and play full game (localhost)
- ✅ All dice mechanics work correctly
- ✅ Leaderboard shows accurate data (localStorage)
- ✅ PDF export generates baseball cards
- ✅ Game persists between browser sessions
- ✅ No major bugs or crashes
- ✅ Complete documentation provided
- ✅ Ready for Supabase upgrade

**Phase 2 Complete When:**
- ✅ Multiple users can access shared environment
- ✅ Real-time leaderboard updates
- ✅ Deployed to public URL
- ✅ Production-ready performance

---

**CURSOR: Start with Phase 1 only. Build the complete localStorage version first. Do NOT attempt Supabase integration until Phase 1 is 100% working and tested.**

**Begin with character creation screen, then provide your report card before proceeding to game board.**