'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { Camera, RotateCcw, X, Lightbulb, CheckCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface CameraScreenProps {
  onCapture: (imageData: string) => void
  onBack: () => void
}

const captureGuidelines = [
  'Position your tongue in the center of the oval',
  'Ensure good lighting - face a window if possible',
  'Keep your tongue relaxed and extended',
  'Avoid eating or drinking 30 minutes before scanning',
]

export function CameraScreen({ onCapture, onBack }: CameraScreenProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [isCapturing, setIsCapturing] = useState(false)
  const [showGuidelines, setShowGuidelines] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user')

  const startCamera = useCallback(async () => {
    try {
      setError(null)
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      })
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
      setStream(mediaStream)
    } catch (err) {
      console.error('Error accessing camera:', err)
      setError('Unable to access camera. Please check permissions and try again.')
    }
  }, [facingMode])

  useEffect(() => {
    startCamera()
    
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop())
      }
    }
  }, [startCamera, stream])

  const handleCapture = useCallback(async () => {
    if (!videoRef.current || !canvasRef.current) return

    setIsCapturing(true)
    
    // Add a small delay for the capture animation
    setTimeout(() => {
      const video = videoRef.current!
      const canvas = canvasRef.current!
      const ctx = canvas.getContext('2d')!

      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      ctx.drawImage(video, 0, 0)

      const imageData = canvas.toDataURL('image/jpeg', 0.8)
      onCapture(imageData)
      setIsCapturing(false)
    }, 200)
  }, [onCapture])

  const toggleCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop())
    }
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user')
  }, [stream])

  const handleBack = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop())
    }
    onBack()
  }, [stream, onBack])

  if (error) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Camera size={32} className="text-red-500" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Camera Access Required</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <div className="space-y-3">
              <Button onClick={startCamera} className="w-full">
                Try Again
              </Button>
              <Button onClick={handleBack} variant="outline" className="w-full">
                Go Back
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 p-4 bg-gradient-to-b from-black/50 to-transparent">
        <div className="flex items-center justify-between text-white">
          <Button
            onClick={handleBack}
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/20"
          >
            <X size={20} />
          </Button>
          <h1 className="text-lg font-semibold">Tongue Scan</h1>
          <Button
            onClick={toggleCamera}
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/20"
          >
            <RotateCcw size={20} />
          </Button>
        </div>
      </div>

      {/* Video Stream */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Tongue Guide Overlay */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="relative">
          {/* Tongue outline guide */}
          <div className="w-64 h-80 border-4 border-white rounded-full opacity-70">
            <div className="absolute inset-4 border-2 border-white/50 rounded-full" />
          </div>
          
          {/* Center dot */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full" />
        </div>
      </div>

      {/* Guidelines */}
      <AnimatePresence>
        {showGuidelines && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="absolute bottom-32 left-4 right-4 z-20"
          >
            <Card className="bg-black/70 backdrop-blur-sm border-white/20">
              <CardContent className="p-4">
                <div className="flex items-center mb-3">
                  <Lightbulb size={16} className="text-yellow-400 mr-2" />
                  <span className="text-white font-medium text-sm">
                    Capture Tips
                  </span>
                </div>
                <div className="space-y-1">
                  {captureGuidelines.map((tip, index) => (
                    <div key={index} className="flex items-start text-white/90 text-xs">
                      <CheckCircle size={12} className="text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
                <Button
                  onClick={() => setShowGuidelines(false)}
                  variant="ghost"
                  size="sm"
                  className="text-white/70 hover:text-white mt-2 p-0 h-auto"
                >
                  Got it
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Capture Controls */}
      <div className="absolute bottom-8 left-0 right-0 z-20">
        <div className="flex justify-center">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleCapture}
            disabled={isCapturing}
            className={`w-20 h-20 rounded-full border-4 border-white flex items-center justify-center transition-all duration-200 ${
              isCapturing 
                ? 'bg-white scale-110' 
                : 'bg-white/20 hover:bg-white/30 active:bg-white/40'
            }`}
          >
            {isCapturing ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-8 h-8 bg-primary rounded-full"
              />
            ) : (
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                <Camera size={24} className="text-black" />
              </div>
            )}
          </motion.button>
        </div>
        
        {!showGuidelines && (
          <div className="text-center mt-4">
            <p className="text-white/70 text-sm">
              Position your tongue in the oval and tap to capture
            </p>
          </div>
        )}
      </div>

      {/* Capture Flash Effect */}
      <AnimatePresence>
        {isCapturing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-white z-30"
          />
        )}
      </AnimatePresence>

      {/* Hidden canvas for capture */}
      <canvas
        ref={canvasRef}
        className="hidden"
      />
    </div>
  )
}
