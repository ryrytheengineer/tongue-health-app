'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { Camera, Shield, Zap, Heart } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface OnboardingFlowProps {
  onComplete: () => void
}

const onboardingSteps = [
  {
    id: 1,
    title: 'Welcome to 👅 Tongue Health AI',
    description: 'Your personal wellness companion that helps you monitor your health through tongue analysis.',
    icon: Heart,
    content: 'Track your daily wellness with AI-powered insights and personalized recommendations.',
  },
  {
    id: 2,
    title: 'How It Works',
    description: 'Simply scan your tongue daily to get instant health insights.',
    icon: Zap,
    content: 'Our AI analyzes your tongue for signs of dehydration, oral health, and overall wellness indicators.',
  },
  {
    id: 3,
    title: 'Privacy & Security',
    description: 'Your health data stays private and secure.',
    icon: Shield,
    content: 'All images are processed locally on your device. You control whether to store data locally or in the cloud.',
  },
  {
    id: 4,
    title: 'Camera Permission',
    description: 'We need camera access to capture tongue images for analysis.',
    icon: Camera,
    content: 'This permission is required to take photos of your tongue for health analysis.',
    requiresPermission: true,
  },
]

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [permissionGranted, setPermissionGranted] = useState(false)
  const [isRequestingPermission, setIsRequestingPermission] = useState(false)

  const currentStepData = onboardingSteps[currentStep]

  const handleNext = async () => {
    if (currentStepData.requiresPermission && !permissionGranted) {
      await requestCameraPermission()
      return
    }

    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onComplete()
    }
  }

  const requestCameraPermission = async () => {
    setIsRequestingPermission(true)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user' } 
      })
      stream.getTracks().forEach(track => track.stop())
      setPermissionGranted(true)
      setTimeout(() => {
        onComplete()
      }, 1000)
    } catch (error) {
      console.error('Camera permission denied:', error)
      // Still allow to continue, but show warning
      setPermissionGranted(false)
    }
    setIsRequestingPermission(false)
  }

  const handleSkip = () => {
    onComplete()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <Card variant="elevated" className="text-center">
              <CardContent className="p-8">
                <div className="mb-6">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <currentStepData.icon size={40} className="text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    {currentStepData.title}
                  </h2>
                  <p className="text-gray-600 mb-6">
                    {currentStepData.description}
                  </p>
                  <p className="text-sm text-gray-500">
                    {currentStepData.content}
                  </p>
                </div>

                <div className="space-y-4">
                  <Button
                    onClick={handleNext}
                    size="lg"
                    className="w-full"
                    isLoading={isRequestingPermission}
                  >
                    {currentStepData.requiresPermission
                      ? permissionGranted
                        ? '✓ Permission Granted'
                        : 'Grant Camera Permission'
                      : currentStep === onboardingSteps.length - 1
                      ? 'Get Started'
                      : 'Continue'
                    }
                  </Button>

                  {!currentStepData.requiresPermission && (
                    <Button
                      onClick={handleSkip}
                      variant="ghost"
                      size="lg"
                      className="w-full"
                    >
                      Skip
                    </Button>
                  )}
                </div>

                {/* Progress indicator */}
                <div className="flex justify-center space-x-2 mt-8">
                  {onboardingSteps.map((_, index) => (
                    <div
                      key={index}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentStep
                          ? 'bg-primary w-8'
                          : index < currentStep
                          ? 'bg-primary/50'
                          : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>

        {/* Disclaimer */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            This app is for wellness tracking only and does not provide medical diagnosis. 
            Consult healthcare professionals for medical concerns.
          </p>
        </div>
      </div>
    </div>
  )
}
