export interface ScanResult {
  id: string
  date: Date
  image: string
  healthScore: number
  insights: string[]
  recommendations: string[]
  areas: AnalysisArea[]
}

export interface AnalysisArea {
  id: string
  name: string
  condition: 'normal' | 'attention' | 'concern'
  description: string
  coordinates?: {
    x: number
    y: number
    width: number
    height: number
  }
}

export interface UserProfile {
  id: string
  name?: string
  email?: string
  dateJoined: Date
  preferences: UserPreferences
  streak: number
  totalScans: number
  badges: Badge[]
}

export interface UserPreferences {
  notifications: boolean
  reminderTime?: string
  darkMode: boolean
  dataStorage: 'local' | 'cloud'
  language: string
}

export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  earnedDate?: Date
  progress?: number
  maxProgress?: number
}

export interface Article {
  id: string
  title: string
  content: string
  readTime: number
  category: 'oral-health' | 'gut-health' | 'hydration' | 'stress' | 'tcm' | 'general'
  tags: string[]
  publishedDate: Date
  featured?: boolean
}

export interface HealthTip {
  id: string
  title: string
  description: string
  category: string
  actionable: boolean
}

export type NavigationScreen = 'home' | 'camera' | 'results' | 'history' | 'learn' | 'profile' | 'onboarding'

export interface CameraPermission {
  granted: boolean
  requested: boolean
  error?: string
}

export interface AppState {
  currentScreen: NavigationScreen
  user: UserProfile | null
  scanHistory: ScanResult[]
  cameraPermission: CameraPermission
  isLoading: boolean
}
