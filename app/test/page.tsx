'use client'

import { useState, useEffect } from 'react'
import { GameStorage } from '../lib/storage'

export default function TestPage() {
  const [testResult, setTestResult] = useState<string>('Testing...')
  const [localStorageAvailable, setLocalStorageAvailable] = useState<boolean>(false)

  useEffect(() => {
    try {
      // Test if localStorage is available
      const testKey = 'test_key'
      localStorage.setItem(testKey, 'test_value')
      const retrieved = localStorage.getItem(testKey)
      localStorage.removeItem(testKey)
      
      if (retrieved === 'test_value') {
        setLocalStorageAvailable(true)
        setTestResult('localStorage is working!')
      } else {
        setLocalStorageAvailable(false)
        setTestResult('localStorage test failed')
      }
    } catch (error) {
      setLocalStorageAvailable(false)
      setTestResult(`localStorage error: ${error}`)
    }
  }, [])

  const testGameStorage = () => {
    try {
      // Test GameStorage class
      const testPlayer = {
        id: 'test-123',
        name: 'Test Player',
        character_class: 'STRATEGIST',
        skills: {
          leadership: 1,
          communication: 1,
          analytics: 1,
          creativity: 1,
          strategy: 1,
          technical: 1
        },
        created_at: new Date().toISOString()
      }
      
      GameStorage.savePlayer(testPlayer)
      const retrieved = GameStorage.getCurrentPlayer()
      
      if (retrieved && retrieved.name === 'Test Player') {
        setTestResult('GameStorage is working! Player saved and retrieved successfully.')
      } else {
        setTestResult('GameStorage test failed - player not retrieved correctly')
      }
    } catch (error) {
      setTestResult(`GameStorage error: ${error}`)
    }
  }

  const clearTestData = () => {
    try {
      GameStorage.clearAllData()
      setTestResult('Test data cleared')
    } catch (error) {
      setTestResult(`Clear error: ${error}`)
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="game-title mb-8">Storage Test Page</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Test Results</h2>
          <div className="mb-4">
            <strong>localStorage Available:</strong> {localStorageAvailable ? '✅ Yes' : '❌ No'}
          </div>
          <div className="mb-4">
            <strong>Test Result:</strong> {testResult}
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Actions</h2>
          <div className="space-x-4">
            <button
              onClick={testGameStorage}
              className="px-4 py-2 bg-[#4F7942] text-white rounded-lg hover:bg-[#3d5f33] transition-colors"
            >
              Test GameStorage
            </button>
            <button
              onClick={clearTestData}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Clear Test Data
            </button>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4">Debug Info</h2>
          <div className="text-sm font-mono bg-gray-100 p-4 rounded">
            <div>User Agent: {navigator.userAgent}</div>
            <div>Platform: {navigator.platform}</div>
            <div>Cookie Enabled: {navigator.cookieEnabled ? 'Yes' : 'No'}</div>
            <div>Online: {navigator.onLine ? 'Yes' : 'No'}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
