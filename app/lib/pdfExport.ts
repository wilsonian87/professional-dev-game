// PDF export functionality for generating baseball cards

import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import { Player, GameSession } from '../types/game'

export class PDFExport {
  // Generate a baseball card-style PDF for the player
  static async generateBaseballCard(player: Player, gameSession: GameSession): Promise<jsPDF> {
    try {
      // Create a temporary HTML element for the baseball card
      const cardElement = this.createBaseballCardHTML(player, gameSession)
      document.body.appendChild(cardElement)
      
      // Convert HTML to canvas
      const canvas = await html2canvas(cardElement, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#FAF9F6'
      })
      
      // Remove temporary element
      document.body.removeChild(cardElement)
      
      // Create PDF
      const pdf = new jsPDF('landscape', 'mm', 'a4')
      const imgWidth = 297 // A4 landscape width in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width
      
      // Add image to PDF
      const imgData = canvas.toDataURL('image/png')
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight)
      
      return pdf
    } catch (error) {
      console.error('PDF generation error:', error)
      throw new Error('Failed to generate PDF')
    }
  }

  // Create HTML element for the baseball card
  private static createBaseballCardHTML(player: Player, gameSession: GameSession): HTMLDivElement {
    const card = document.createElement('div')
    card.style.cssText = `
      position: fixed;
      top: -9999px;
      left: -9999px;
      width: 800px;
      height: 600px;
      background: linear-gradient(135deg, #4F7942 0%, #8B5A3C 100%);
      border-radius: 20px;
      padding: 40px;
      color: white;
      font-family: Arial, sans-serif;
      box-shadow: 0 20px 40px rgba(0,0,0,0.3);
    `
    
    // Calculate stats
    const progress = Math.min((gameSession.current_position / 48) * 100, 100)
    const efficiency = gameSession.total_rolls > 0 ? 
      Math.round((gameSession.total_skill_points / gameSession.total_rolls) * 100) : 0
    
    card.innerHTML = `
      <div style="display: flex; height: 100%;">
        <!-- Left side - Player info -->
        <div style="flex: 1; display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <h1 style="font-size: 48px; margin: 0 0 20px 0; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);">
              ${player.name}
            </h1>
            <div style="background: rgba(255,255,255,0.2); padding: 15px; border-radius: 10px; margin-bottom: 20px;">
              <h3 style="margin: 0 0 10px 0; font-size: 24px;">${player.character_class}</h3>
              <p style="margin: 0; font-size: 16px; opacity: 0.9;">Professional Development Champion</p>
            </div>
          </div>
          
          <!-- Skills -->
          <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 10px;">
            <h3 style="margin: 0 0 15px 0; font-size: 20px;">Skills</h3>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              ${Object.entries(player.skills).map(([skill, value]) => `
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="font-size: 14px; text-transform: capitalize;">${skill}</span>
                  <div style="display: flex; gap: 2px;">
                    ${Array.from({length: 5}, (_, i) => 
                      `<div style="width: 12px; height: 12px; border-radius: 50%; background: ${i < value ? '#F4A261' : 'rgba(255,255,255,0.3)'};"></div>`
                    ).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
        
        <!-- Right side - Game stats -->
        <div style="flex: 1; display: flex; flex-direction: column; justify-content: space-between; margin-left: 30px;">
          <div style="text-align: center;">
            <h2 style="font-size: 36px; margin: 0 0 30px 0; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);">
              Game Stats
            </h2>
          </div>
          
          <!-- Stats grid -->
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div style="background: rgba(255,255,255,0.2); padding: 20px; border-radius: 10px; text-align: center;">
              <div style="font-size: 48px; font-weight: bold; color: #F4A261;">${gameSession.total_rolls}</div>
              <div style="font-size: 16px; opacity: 0.9;">Total Rolls</div>
            </div>
            
            <div style="background: rgba(255,255,255,0.2); padding: 20px; border-radius: 10px; text-align: center;">
              <div style="font-size: 48px; font-weight: bold; color: #F4A261;">${gameSession.total_skill_points}</div>
              <div style="font-size: 16px; opacity: 0.9;">Skill Points</div>
            </div>
            
            <div style="background: rgba(255,255,255,0.2); padding: 20px; border-radius: 10px; text-align: center;">
              <div style="font-size: 48px; font-weight: bold; color: #F4A261;">${Math.round(progress)}%</div>
              <div style="font-size: 16px; opacity: 0.9;">Progress</div>
            </div>
            
            <div style="background: rgba(255,255,255,0.2); padding: 20px; border-radius: 10px; text-align: center;">
              <div style="font-size: 48px; font-weight: bold; color: #F4A261;">${efficiency}%</div>
              <div style="font-size: 16px; opacity: 0.9;">Efficiency</div>
            </div>
          </div>
          
          <!-- Progress bar -->
          <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 10px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
              <span style="font-size: 16px;">Board Progress</span>
              <span style="font-size: 16px;">${gameSession.current_position}/48</span>
            </div>
            <div style="background: rgba(255,255,255,0.3); height: 20px; border-radius: 10px; overflow: hidden;">
              <div style="background: #F4A261; height: 100%; width: ${progress}%; transition: width 0.3s ease;"></div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Footer -->
      <div style="position: absolute; bottom: 20px; left: 40px; right: 40px; text-align: center; opacity: 0.7;">
        <p style="margin: 0; font-size: 14px;">
          Generated on ${new Date().toLocaleDateString()} • Professional Development Game
        </p>
      </div>
    `
    
    return card
  }

  // Download the PDF
  static async downloadBaseballCard(player: Player, gameSession: GameSession, filename?: string): Promise<void> {
    try {
      const pdf = await this.generateBaseballCard(player, gameSession)
      const defaultFilename = `${player.name.replace(/\s+/g, '_')}_baseball_card.pdf`
      pdf.save(filename || defaultFilename)
    } catch (error) {
      console.error('PDF download error:', error)
      throw new Error('Failed to download PDF')
    }
  }

  // Generate PDF for multiple players (leaderboard)
  static async generateLeaderboardPDF(leaderboard: Array<{ name: string; total_skill_points: number; total_rolls: number; completed_at: string }>): Promise<jsPDF> {
    try {
      const pdf = new jsPDF('portrait', 'mm', 'a4')
      
      // Title
      pdf.setFontSize(24)
      pdf.setTextColor(79, 121, 66) // #4F7942
      pdf.text('Professional Development Game - Leaderboard', 20, 30)
      
      // Date
      pdf.setFontSize(12)
      pdf.setTextColor(100, 100, 100)
      pdf.text(`Generated on ${new Date().toLocaleDateString()}`, 20, 40)
      
      // Leaderboard table
      let yPosition = 60
      pdf.setFontSize(14)
      pdf.setTextColor(79, 121, 66)
      
      // Headers
      pdf.text('Rank', 20, yPosition)
      pdf.text('Name', 40, yPosition)
      pdf.text('Skill Points', 120, yPosition)
      pdf.text('Rolls', 180, yPosition)
      pdf.text('Completed', 220, yPosition)
      
      yPosition += 10
      pdf.setFontSize(12)
      pdf.setTextColor(100, 100, 100)
      
      // Data rows
      leaderboard.forEach((entry, index) => {
        if (yPosition > 250) {
          pdf.addPage()
          yPosition = 30
        }
        
        pdf.text(`${index + 1}`, 20, yPosition)
        pdf.text(entry.name, 40, yPosition)
        pdf.text(entry.total_skill_points.toString(), 120, yPosition)
        pdf.text(entry.total_rolls.toString(), 180, yPosition)
        pdf.text(new Date(entry.completed_at).toLocaleDateString(), 220, yPosition)
        
        yPosition += 15
      })
      
      return pdf
    } catch (error) {
      console.error('Leaderboard PDF generation error:', error)
      throw new Error('Failed to generate leaderboard PDF')
    }
  }
}
