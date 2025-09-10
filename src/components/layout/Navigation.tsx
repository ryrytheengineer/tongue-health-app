'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Home, Camera, History, BookOpen, User } from 'lucide-react'

interface NavigationProps {
  currentScreen: string
  onScreenChange: (screen: string) => void
}

const navigationItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'history', label: 'History', icon: History },
  { id: 'camera', label: 'Scan', icon: Camera, primary: true },
  { id: 'learn', label: 'Learn', icon: BookOpen },
  { id: 'profile', label: 'Profile', icon: User },
]

export function Navigation({ currentScreen, onScreenChange }: NavigationProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-50">
      <div className="flex justify-around items-center max-w-md mx-auto">
        {navigationItems.map((item) => {
          const Icon = item.icon
          const isActive = currentScreen === item.id
          const isPrimary = item.primary
          
          return (
            <button
              key={item.id}
              onClick={() => onScreenChange(item.id)}
              className={cn(
                'flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-200',
                isPrimary && 'bg-primary text-white shadow-lg transform -translate-y-2',
                !isPrimary && isActive && 'text-primary bg-primary/10',
                !isPrimary && !isActive && 'text-gray-500 hover:text-primary hover:bg-primary/5'
              )}
            >
              <Icon 
                size={isPrimary ? 28 : 24} 
                className={cn(
                  'transition-all duration-200',
                  isPrimary && 'drop-shadow-sm'
                )} 
              />
              <span 
                className={cn(
                  'text-xs mt-1 font-medium transition-all duration-200',
                  isPrimary && 'text-white',
                  !isPrimary && isActive && 'text-primary',
                  !isPrimary && !isActive && 'text-gray-500'
                )}
              >
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}

export function NavigationSpacer() {
  return <div className="h-20" />
}
