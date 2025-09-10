'use client'

import { useState, useEffect } from 'react'
import { OnboardingFlow } from '@/components/onboarding/OnboardingFlow'
import { HomeScreen } from '@/components/screens/HomeScreen'
import { CameraScreen } from '@/components/screens/CameraScreen'
import { ResultsScreen } from '@/components/screens/ResultsScreen'
import { Navigation, NavigationSpacer } from '@/components/layout/Navigation'
import { ScanResult } from '@/types'

type Screen = 'onboarding' | 'home' | 'camera' | 'results' | 'history' | 'learn' | 'profile'

export default function TongueHealthApp() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding')
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false)
  const [currentScanImage, setCurrentScanImage] = useState<string | null>(null)
  const [scanHistory, setScanHistory] = useState<ScanResult[]>([])

  useEffect(() => {
    // Check if user has completed onboarding
    const completed = localStorage.getItem('onboarding_completed')
    if (completed) {
      setHasCompletedOnboarding(true)
      setCurrentScreen('home')
    }
  }, [])

  const handleOnboardingComplete = () => {
    localStorage.setItem('onboarding_completed', 'true')
    setHasCompletedOnboarding(true)
    setCurrentScreen('home')
  }

  const handleScanClick = () => {
    setCurrentScreen('camera')
  }

  const handleCameraCapture = (imageData: string) => {
    setCurrentScanImage(imageData)
    setCurrentScreen('results')
  }

  const handleSaveResult = (result: ScanResult) => {
    setScanHistory(prev => [result, ...prev])
    // In a real app, you would also save to localStorage or a database
    localStorage.setItem('scan_history', JSON.stringify([result, ...scanHistory]))
  }

  const handleScreenChange = (screen: string) => {
    setCurrentScreen(screen as Screen)
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'onboarding':
        return <OnboardingFlow onComplete={handleOnboardingComplete} />
      
      case 'home':
        return <HomeScreen onScanClick={handleScanClick} />
      
      case 'camera':
        return (
          <CameraScreen
            onCapture={handleCameraCapture}
            onBack={() => setCurrentScreen('home')}
          />
        )
      
      case 'results':
        return currentScanImage ? (
          <ResultsScreen
            imageData={currentScanImage}
            onBack={() => setCurrentScreen('home')}
            onSaveResult={handleSaveResult}
          />
        ) : (
          <HomeScreen onScanClick={handleScanClick} />
        )
      
      case 'history':
        return (
          <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 p-4 pb-24">
            <div className="max-w-md mx-auto pt-8">
              <h1 className="text-2xl font-bold text-center mb-8">Scan History</h1>
              <div className="text-center text-gray-500">
                <p>Coming soon! 📊</p>
                <p className="text-sm mt-2">Your scan history and trends will appear here</p>
              </div>
            </div>
            <NavigationSpacer />
          </div>
        )
      
      case 'learn':
        return (
          <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 p-4 pb-24">
            <div className="max-w-md mx-auto pt-8">
              <h1 className="text-2xl font-bold text-center mb-8">Learn</h1>
              <div className="text-center text-gray-500">
                <p>Coming soon! 📚</p>
                <p className="text-sm mt-2">Educational articles about tongue health will appear here</p>
              </div>
            </div>
            <NavigationSpacer />
          </div>
        )
      
      case 'profile':
        return (
          <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 p-4 pb-24">
            <div className="max-w-md mx-auto pt-8">
              <h1 className="text-2xl font-bold text-center mb-8">Profile</h1>
              <div className="text-center text-gray-500">
                <p>Coming soon! 👤</p>
                <p className="text-sm mt-2">Your profile and settings will appear here</p>
              </div>
            </div>
            <NavigationSpacer />
          </div>
        )
      
      default:
        return <HomeScreen onScanClick={handleScanClick} />
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {renderScreen()}
      
      {hasCompletedOnboarding && currentScreen !== 'camera' && currentScreen !== 'results' && (
        <Navigation 
          currentScreen={currentScreen}
          onScreenChange={handleScreenChange}
        />
      )}
    </div>
  )
}
