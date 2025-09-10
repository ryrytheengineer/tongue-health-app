'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Progress } from '@/components/ui/Progress'
import { ArrowLeft, Share, Bookmark, Lightbulb, AlertTriangle, CheckCircle, Droplets, Heart, Brain } from 'lucide-react'
import { motion } from 'framer-motion'

interface ResultsScreenProps {
  imageData: string
  onBack: () => void
  onSaveResult: (result: any) => void
}

// Mock AI analysis results - in a real app, this would come from your AI service
const mockResults = {
  healthScore: 78,
  overallStatus: 'good',
  insights: [
    {
      id: 1,
      type: 'hydration',
      title: 'Hydration Level',
      status: 'attention',
      description: 'Slight dryness detected on tongue surface',
      recommendation: 'Increase water intake throughout the day',
      icon: Droplets,
    },
    {
      id: 2,
      type: 'oral_health',
      title: 'Oral Health',
      status: 'good',
      description: 'Tongue coating appears normal',
      recommendation: 'Continue current oral hygiene routine',
      icon: Heart,
    },
    {
      id: 3,
      type: 'stress',
      title: 'Stress Indicators',
      status: 'normal',
      description: 'No significant stress markers detected',
      recommendation: 'Keep up healthy lifestyle habits',
      icon: Brain,
    },
  ],
  lifestyleTips: [
    'Drink a glass of water now to improve hydration',
    'Consider using a tongue scraper in your morning routine',
    'Avoid acidic foods for the next few hours',
    'Practice deep breathing exercises for overall wellness',
  ]
}

const statusIcons = {
  good: CheckCircle,
  attention: AlertTriangle,
  normal: CheckCircle,
}

const statusColors = {
  good: 'text-green-500 bg-green-50',
  attention: 'text-yellow-500 bg-yellow-50',
  normal: 'text-green-500 bg-green-50',
}

export function ResultsScreen({ imageData, onBack, onSaveResult }: ResultsScreenProps) {
  const [showLifestyleTips, setShowLifestyleTips] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  const handleSave = () => {
    const result = {
      id: Date.now().toString(),
      date: new Date(),
      image: imageData,
      healthScore: mockResults.healthScore,
      insights: mockResults.insights.map(i => i.description),
      recommendations: mockResults.lifestyleTips,
    }
    
    onSaveResult(result)
    setIsSaved(true)
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Tongue Health Results',
          text: `Health Score: ${mockResults.healthScore}/100 - Track your wellness with Tongue Health AI`,
          url: window.location.origin,
        })
      } catch (error) {
        console.log('Error sharing:', error)
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 p-4 pb-24">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between pt-8">
          <Button
            onClick={onBack}
            variant="ghost"
            size="sm"
            className="text-gray-600"
          >
            <ArrowLeft size={20} className="mr-1" />
            Back
          </Button>
          <h1 className="text-xl font-semibold">Scan Results</h1>
          <div className="flex space-x-2">
            <Button
              onClick={handleShare}
              variant="ghost"
              size="sm"
              className="text-gray-600"
            >
              <Share size={20} />
            </Button>
            <Button
              onClick={handleSave}
              variant="ghost"
              size="sm"
              className={isSaved ? 'text-primary' : 'text-gray-600'}
            >
              <Bookmark size={20} fill={isSaved ? 'currentColor' : 'none'} />
            </Button>
          </div>
        </div>

        {/* Image and Health Score */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Card variant="elevated">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100">
                  <img
                    src={imageData}
                    alt="Tongue scan"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-600">
                      Health Score
                    </span>
                    <span className="text-3xl font-bold text-primary">
                      {mockResults.healthScore}
                    </span>
                  </div>
                  <Progress 
                    value={mockResults.healthScore} 
                    variant="health"
                    size="lg"
                    className="mb-2"
                  />
                  <p className="text-sm text-gray-600">
                    {new Date().toLocaleDateString('en-US', { 
                      weekday: 'long',
                      month: 'short', 
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Analysis Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-3"
        >
          <h2 className="text-lg font-semibold text-foreground">
            Analysis Results
          </h2>
          
          {mockResults.insights.map((insight, index) => {
            const StatusIcon = statusIcons[insight.status as keyof typeof statusIcons]
            const InsightIcon = insight.icon
            
            return (
              <Card key={insight.id}>
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <InsightIcon size={20} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-medium text-foreground">
                          {insight.title}
                        </h3>
                        <div className={`flex items-center px-2 py-1 rounded-full ${statusColors[insight.status as keyof typeof statusColors]}`}>
                          <StatusIcon size={12} className="mr-1" />
                          <span className="text-xs font-medium capitalize">
                            {insight.status}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        {insight.description}
                      </p>
                      <p className="text-sm text-primary font-medium">
                        💡 {insight.recommendation}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </motion.div>

        {/* Lifestyle Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-gradient-to-r from-accent/10 to-primary/10">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-lg">
                <Lightbulb size={20} className="text-primary mr-2" />
                Lifestyle Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              {showLifestyleTips ? (
                <div className="space-y-3">
                  {mockResults.lifestyleTips.map((tip, index) => (
                    <div key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                      <p className="text-sm text-gray-700">{tip}</p>
                    </div>
                  ))}
                  <Button
                    onClick={() => setShowLifestyleTips(false)}
                    variant="ghost"
                    size="sm"
                    className="text-primary mt-2"
                  >
                    Show Less
                  </Button>
                </div>
              ) : (
                <div>
                  <p className="text-sm text-gray-700 mb-3">
                    {mockResults.lifestyleTips[0]}
                  </p>
                  <Button
                    onClick={() => setShowLifestyleTips(true)}
                    variant="ghost"
                    size="sm"
                    className="text-primary"
                  >
                    See All Tips ({mockResults.lifestyleTips.length})
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-3"
        >
          <Button
            onClick={handleSave}
            className="w-full"
            variant={isSaved ? "outline" : "primary"}
          >
            {isSaved ? '✓ Saved to History' : 'Save Results'}
          </Button>
          
          <div className="grid grid-cols-2 gap-3">
            <Button
              onClick={onBack}
              variant="outline"
              className="flex-1"
            >
              Scan Again
            </Button>
            <Button
              onClick={() => window.location.href = '/learn'}
              variant="secondary"
              className="flex-1"
            >
              Learn More
            </Button>
          </div>
        </motion.div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <p className="text-xs text-gray-500">
            These results are for wellness tracking only and do not constitute medical advice. 
            Consult healthcare professionals for medical concerns.
          </p>
        </motion.div>
      </div>
    </div>
  )
}
