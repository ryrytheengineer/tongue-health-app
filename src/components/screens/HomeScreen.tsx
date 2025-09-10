'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Progress } from '@/components/ui/Progress'
import { Camera, TrendingUp, Calendar, Award, Droplets, Heart } from 'lucide-react'
import { motion } from 'framer-motion'
import { formatDate } from '@/lib/utils'

interface HomeScreenProps {
  onScanClick: () => void
}

// Mock data - in a real app, this would come from your state management
const mockUserData = {
  lastScanDate: new Date(Date.now() - 24 * 60 * 60 * 1000), // Yesterday
  lastHealthScore: 78,
  streak: 5,
  totalScans: 23,
  weeklyAverage: 82,
}

const healthTips = [
  'Stay hydrated! Drink at least 8 glasses of water today 💧',
  'Your tongue coating suggests good oral hygiene 👅',
  'Consider reducing caffeine intake for better sleep quality ☕',
  'Great job maintaining your daily scan streak! 🔥',
]

const quickStats = [
  {
    icon: TrendingUp,
    label: 'Weekly Average',
    value: mockUserData.weeklyAverage,
    suffix: '/100',
    color: 'text-green-500',
  },
  {
    icon: Award,
    label: 'Current Streak',
    value: mockUserData.streak,
    suffix: ' days',
    color: 'text-primary',
  },
  {
    icon: Calendar,
    label: 'Total Scans',
    value: mockUserData.totalScans,
    suffix: '',
    color: 'text-secondary',
  },
]

export function HomeScreen({ onScanClick }: HomeScreenProps) {
  const [currentTip, setCurrentTip] = useState(0)
  const [greeting, setGreeting] = useState('')

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12) setGreeting('Good morning')
    else if (hour < 18) setGreeting('Good afternoon')
    else setGreeting('Good evening')

    // Rotate health tips every 5 seconds
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % healthTips.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const isToday = (date: Date) => {
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  const hasScannedToday = isToday(mockUserData.lastScanDate)

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 p-4 pb-24">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center pt-8 pb-4"
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {greeting}! 👋
          </h1>
          <p className="text-gray-600">
            {hasScannedToday
              ? "You've completed today's scan"
              : "Ready for your daily tongue scan?"}
          </p>
        </motion.div>

        {/* Main Scan Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <Card variant="elevated" className="bg-gradient-to-br from-primary to-primary/80 text-white">
            <CardContent className="p-8 text-center">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera size={40} className="text-white" />
              </div>
              <h2 className="text-xl font-semibold mb-2">
                {hasScannedToday ? 'Scan Again' : 'Daily Tongue Scan'}
              </h2>
              <p className="text-white/90 mb-6">
                {hasScannedToday
                  ? 'Track changes throughout the day'
                  : 'Get your daily health insights'}
              </p>
              <Button
                onClick={onScanClick}
                variant="secondary"
                size="lg"
                className="bg-white text-primary hover:bg-white/90 w-full"
              >
                Start Scan 👅
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Last Scan Results */}
        {mockUserData.lastHealthScore && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between">
                  <span>Last Scan Results</span>
                  <span className="text-sm text-gray-500">
                    {formatDate(mockUserData.lastScanDate)}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium">Health Score</span>
                  <span className="text-2xl font-bold text-primary">
                    {mockUserData.lastHealthScore}/100
                  </span>
                </div>
                <Progress 
                  value={mockUserData.lastHealthScore} 
                  variant="health"
                  size="lg"
                />
                <div className="flex items-center mt-3 p-3 bg-green-50 rounded-lg">
                  <Heart size={16} className="text-green-500 mr-2" />
                  <span className="text-sm text-green-700">
                    Overall health looks good
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-3 gap-3"
        >
          {quickStats.map((stat, index) => (
            <Card key={stat.label} className="text-center">
              <CardContent className="p-4">
                <stat.icon size={20} className={`mx-auto mb-2 ${stat.color}`} />
                <div className={`text-lg font-bold ${stat.color}`}>
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Daily Tip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-gradient-to-r from-accent/10 to-primary/10">
            <CardContent className="p-4">
              <div className="flex items-center mb-2">
                <Droplets size={16} className="text-primary mr-2" />
                <span className="text-sm font-medium text-primary">
                  Daily Tip
                </span>
              </div>
              <p className="text-sm text-gray-700">
                {healthTips[currentTip]}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Streak Motivation */}
        {mockUserData.streak > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="bg-gradient-to-r from-primary/10 to-secondary/10">
              <CardContent className="p-4 text-center">
                <div className="text-2xl mb-2">🔥</div>
                <h3 className="font-semibold text-foreground mb-1">
                  {mockUserData.streak} Day Streak!
                </h3>
                <p className="text-sm text-gray-600">
                  Keep it up! Consistency is key to better health insights.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  )
}
